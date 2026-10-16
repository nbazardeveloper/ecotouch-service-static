import { NextResponse } from "next/server";
import type { NextFetchEvent, NextRequest } from "next/server";
import { AD_CLICK_PARAMS, logVisit } from "@/lib/visitLog";

// Railway's edge puts the real client address first in X-Forwarded-For.
function clientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

// /admin/* is behind HTTP Basic auth (ADMIN_USER / ADMIN_PASSWORD env vars).
// With no ADMIN_PASSWORD set the admin pages simply don't exist.
function checkAdmin(req: NextRequest): NextResponse | null {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return new NextResponse("Not found", { status: 404 });
  const user = process.env.ADMIN_USER || "admin";
  const auth = req.headers.get("authorization") ?? "";
  if (auth.startsWith("Basic ")) {
    const [u, ...rest] = atob(auth.slice(6)).split(":");
    if (u === user && rest.join(":") === password) return null;
  }
  return new NextResponse("Authentication required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="admin"' },
  });
}

export function proxy(req: NextRequest, event: NextFetchEvent) {
  const { pathname, searchParams, search } = req.nextUrl;

  if (pathname.startsWith("/admin")) {
    const denied = checkAdmin(req);
    if (denied) return denied;
    return NextResponse.next();
  }

  // Only count real page loads, not client-side navigations / link prefetches
  // (would inflate per-IP counts). Next strips its own rsc/_rsc markers before
  // proxy runs, so go by what the browser says it's fetching instead.
  const dest = req.headers.get("sec-fetch-dest");
  const isPageLoad =
    req.method === "GET" &&
    req.headers.get("purpose") !== "prefetch" &&
    (dest ? dest === "document" : (req.headers.get("accept") ?? "").includes("text/html"));

  if (isPageLoad) {
    const adParam = AD_CLICK_PARAMS.find((p) => searchParams.has(p));
    event.waitUntil(
      logVisit({
        ip: clientIp(req),
        path: pathname,
        query: search,
        adClickId: adParam ? `${adParam}:${searchParams.get(adParam)}` : null,
        userAgent: req.headers.get("user-agent") ?? "",
        referer: req.headers.get("referer") ?? "",
      })
    );
  }

  return NextResponse.next();
}

export const config = {
  // Pages only: no Next internals, API routes or files with an extension
  // (images, fonts, robots.txt, sitemap.xml, ...).
  matcher: ["/((?!_next/|api/|.*\\.[a-zA-Z0-9]+$).*)"],
};
