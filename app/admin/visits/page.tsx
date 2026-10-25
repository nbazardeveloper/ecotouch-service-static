import type { Metadata } from "next";
import { TRAP_PATHS, getReport } from "@/lib/visitLog";

// Protected by HTTP Basic auth in proxy.ts.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Ad click report",
  robots: { index: false, follow: false },
};

const PERIODS = [1, 7, 30, 90];

function fmt(d: Date) {
  return new Date(d).toLocaleString("en-US", { timeZone: "America/Chicago", dateStyle: "short", timeStyle: "short" });
}

export default async function VisitsPage({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  const { days: daysParam } = await searchParams;
  const days = PERIODS.includes(Number(daysParam)) ? Number(daysParam) : 7;
  const report = await getReport(days);

  return (
    <section className="container mx-auto px-4 py-32 text-sm">
      <h1 className="mb-2 text-2xl font-bold">Google Ads clicks by IP</h1>
      <p className="mb-6 text-gray-500">
        Paid clicks = landings with a gclid / gbraid / wbraid parameter. Times are Chicago time.
      </p>

      <div className="mb-8 flex gap-2">
        {PERIODS.map((p) => (
          <a
            key={p}
            href={`?days=${p}`}
            className={`rounded border px-3 py-1 ${p === days ? "bg-black text-white dark:bg-white dark:text-black" : ""}`}
          >
            {p === 1 ? "24 hours" : `${p} days`}
          </a>
        ))}
      </div>

      {!report ? (
        <p>DATABASE_URL is not configured — nothing is being recorded.</p>
      ) : (
        <>
          <p className="mb-4 font-semibold">
            {report.totalAdClicks} paid clicks from {report.ips.length} IPs
          </p>

          <h2 className="mb-2 text-lg font-bold">Secret link visits</h2>
          <p className="mb-2 text-gray-500">
            Everyone who opened{" "}
            {TRAP_PATHS.map((p, i) => (
              <span key={p}>
                {i > 0 && " or "}
                <span className="font-mono">{p}/</span>
              </span>
            ))}{" "}
            (all time). Red = the same IP also
            clicked the ads. Messenger link previews (TelegramBot, WhatsApp, facebookexternalhit…) show up here too —
            ignore those rows.
          </p>
          <div className="mb-12 overflow-x-auto">
            {report.trapVisits.length === 0 ? (
              <p>No one has opened the link yet.</p>
            ) : (
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b">
                    <th className="p-2">Time</th>
                    <th className="p-2">Page</th>
                    <th className="p-2">IP</th>
                    <th className="p-2">Paid clicks from this IP</th>
                    <th className="p-2">Device</th>
                  </tr>
                </thead>
                <tbody>
                  {report.trapVisits.map((t, i) => (
                    <tr key={i} className={`border-b ${t.ad_clicks > 0 ? "bg-red-50 dark:bg-red-950" : ""}`}>
                      <td className="p-2 whitespace-nowrap">{fmt(t.created_at)}</td>
                      <td className="p-2 font-mono whitespace-nowrap">{t.path}</td>
                      <td className="p-2 font-mono">{t.ip}</td>
                      <td className="p-2 font-bold">{t.ad_clicks}</td>
                      <td className="max-w-md truncate p-2 text-gray-500" title={t.user_agent}>
                        {t.user_agent}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <h2 className="mb-2 text-lg font-bold">IPs ranked by paid clicks</h2>
          <div className="mb-12 overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b">
                  <th className="p-2">IP</th>
                  <th className="p-2">Paid clicks</th>
                  <th className="p-2">All page loads</th>
                  <th className="p-2">First seen</th>
                  <th className="p-2">Last seen</th>
                  <th className="p-2">Device (last)</th>
                </tr>
              </thead>
              <tbody>
                {report.ips.map((r) => (
                  <tr key={r.ip} className={`border-b ${r.ad_clicks >= 3 ? "bg-red-50 dark:bg-red-950" : ""}`}>
                    <td className="p-2 font-mono">{r.ip}</td>
                    <td className="p-2 font-bold">{r.ad_clicks}</td>
                    <td className="p-2">{r.visits}</td>
                    <td className="p-2 whitespace-nowrap">{fmt(r.first_seen)}</td>
                    <td className="p-2 whitespace-nowrap">{fmt(r.last_seen)}</td>
                    <td className="max-w-md truncate p-2 text-gray-500" title={r.user_agent}>
                      {r.user_agent}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="mb-2 text-lg font-bold">Latest paid clicks</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b">
                  <th className="p-2">Time</th>
                  <th className="p-2">IP</th>
                  <th className="p-2">Clicks from this IP</th>
                  <th className="p-2">Landing page</th>
                  <th className="p-2">Device</th>
                </tr>
              </thead>
              <tbody>
                {report.clicks.map((c, i) => (
                  <tr key={i} className="border-b">
                    <td className="p-2 whitespace-nowrap">{fmt(c.created_at)}</td>
                    <td className="p-2 font-mono">{c.ip}</td>
                    <td className="p-2">{c.ip_ad_clicks}</td>
                    <td className="p-2">{c.path}</td>
                    <td className="max-w-md truncate p-2 text-gray-500" title={c.user_agent}>
                      {c.user_agent}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
