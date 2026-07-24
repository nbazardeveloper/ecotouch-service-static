"use client";

import { useEffect } from "react";

// Next.js requires global-error.tsx to render its own <html>/<body> because
// it replaces the root layout when the crash happens in the layout itself.
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ backgroundColor: "#1E232E", color: "#fff" }}>
        <section
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "0 20px",
          }}
        >
          <div style={{ maxWidth: 520 }}>
            <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 20 }}>
              Sorry, something went wrong
            </h1>
            <p style={{ color: "rgba(255,255,255,0.6)", marginBottom: 32 }}>
              Please try again, or give us a call at (224) 446-4506 if the
              problem continues.
            </p>
            <button
              onClick={() => reset()}
              style={{
                background: "#00674F",
                color: "#fff",
                border: "none",
                borderRadius: 9999,
                padding: "12px 32px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Try Again
            </button>
          </div>
        </section>
      </body>
    </html>
  );
}
