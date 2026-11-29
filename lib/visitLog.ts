// Visit log for spotting paid-click fraud (e.g. a competitor repeatedly
// clicking the Google Ads). proxy.ts records every full page load with the
// visitor's IP; landings that carry a Google Ads click id (gclid / gbraid /
// wbraid) are paid clicks. /admin/visits/ shows which IPs click the ads most,
// and those IPs can be pasted into Google Ads → Campaign settings → IP
// exclusions.
//
// Storage is the Railway Postgres service, wired in through DATABASE_URL.
// Without DATABASE_URL (local dev) nothing is stored. Rows older than
// RETENTION_DAYS are pruned, since IP addresses are personal data.
import { Client } from "pg";

const RETENTION_DAYS = 90;

export { AD_CLICK_PARAMS } from "./visitLogConfig";

// Secret pages sent only to suspected clickers. If the IP that opens one also
// shows up in the paid clicks, that's very likely them.
export const TRAP_PATHS = [
  "/offer/5290c948f4",
  "/permanent-lighting-installation-prices/q7r3k9",
];

// Owner's own IPs: never logged, and hidden from the report.
const IGNORED_IPS = ["24.12.95.162"];

export type Visit = {
  ip: string;
  path: string;
  query: string;
  adClickId: string | null;
  userAgent: string;
  referer: string;
};

// One short-lived connection per operation. A shared Pool would break on
// Cloudflare Workers, where a connection can't be reused by another request;
// it also works fine on a regular Node server.
let ready = false;

async function withDb<T>(fn: (db: Client) => Promise<T>): Promise<T | null> {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  const db = new Client({
    connectionString: url,
    connectionTimeoutMillis: 5000,
  });
  db.on("error", (err) => console.error("[visitLog] connection error", err));
  await db.connect();
  try {
    return await fn(db);
  } finally {
    await db.end().catch(() => undefined);
  }
}

async function ensureTable(db: Client): Promise<void> {
  if (ready) return;
  await db.query(
    `CREATE TABLE IF NOT EXISTS visits (
         id          BIGSERIAL PRIMARY KEY,
         created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
         ip          TEXT NOT NULL,
         path        TEXT NOT NULL,
         query       TEXT NOT NULL DEFAULT '',
         ad_click_id TEXT,
         user_agent  TEXT NOT NULL DEFAULT '',
         referer     TEXT NOT NULL DEFAULT ''
       );
       CREATE INDEX IF NOT EXISTS visits_created_at_idx ON visits (created_at);
       CREATE INDEX IF NOT EXISTS visits_ip_idx ON visits (ip);`,
  );
  ready = true;
}

export async function logVisit(v: Visit): Promise<void> {
  if (!process.env.DATABASE_URL || IGNORED_IPS.includes(v.ip)) return;
  try {
    await withDb(async (db) => {
      await ensureTable(db);
      await db.query(
        `INSERT INTO visits (ip, path, query, ad_click_id, user_agent, referer)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          v.ip,
          v.path,
          v.query.slice(0, 2000),
          v.adClickId,
          v.userAgent.slice(0, 500),
          v.referer.slice(0, 500),
        ],
      );
      // Prune now and then rather than on every insert.
      if (Math.random() < 0.01) {
        await db.query(
          `DELETE FROM visits WHERE created_at < now() - make_interval(days => $1)`,
          [RETENTION_DAYS],
        );
      }
    });
  } catch (err) {
    if ((err as { code?: string })?.code === "42P01") ready = false; // table gone (DB reset) — recreate next time
    console.error("[visitLog] failed to log visit", err);
  }
}

export type IpSummary = {
  ip: string;
  ad_clicks: number;
  visits: number;
  first_seen: Date;
  last_seen: Date;
  user_agent: string;
};

export type AdClick = {
  created_at: Date;
  ip: string;
  path: string;
  user_agent: string;
  ip_ad_clicks: number;
};

export type TrapVisit = {
  created_at: Date;
  ip: string;
  path: string;
  user_agent: string;
  referer: string;
  ad_clicks: number;
};

export async function getReport(days: number): Promise<{
  ips: IpSummary[];
  clicks: AdClick[];
  totalAdClicks: number;
  trapVisits: TrapVisit[];
} | null> {
  return withDb(async (db) => {
    await ensureTable(db);
    const [ips, clicks, total, trap] = await Promise.all([
      db.query<IpSummary>(
        `SELECT ip,
              count(*) FILTER (WHERE ad_click_id IS NOT NULL)::int AS ad_clicks,
              count(*)::int AS visits,
              min(created_at) AS first_seen,
              max(created_at) AS last_seen,
              (array_agg(user_agent ORDER BY created_at DESC))[1] AS user_agent
         FROM visits
        WHERE created_at > now() - make_interval(days => $1)
          AND ip <> ALL($2::text[])
        GROUP BY ip
       HAVING count(*) FILTER (WHERE ad_click_id IS NOT NULL) > 0
        ORDER BY ad_clicks DESC, visits DESC
        LIMIT 200`,
        [days, IGNORED_IPS],
      ),
      db.query<AdClick>(
        `SELECT v.created_at, v.ip, v.path, v.user_agent,
              count(*) OVER (PARTITION BY v.ip)::int AS ip_ad_clicks
         FROM visits v
        WHERE v.ad_click_id IS NOT NULL
          AND v.created_at > now() - make_interval(days => $1)
          AND v.ip <> ALL($2::text[])
        ORDER BY v.created_at DESC
        LIMIT 300`,
        [days, IGNORED_IPS],
      ),
      db.query<{ n: number }>(
        `SELECT count(*)::int AS n FROM visits
        WHERE ad_click_id IS NOT NULL AND created_at > now() - make_interval(days => $1)
          AND ip <> ALL($2::text[])`,
        [days, IGNORED_IPS],
      ),
      // Trap visits are shown regardless of the selected period; paid clicks
      // are counted over the whole retained history.
      db.query<TrapVisit>(
        `SELECT t.created_at, t.ip, t.path, t.user_agent, t.referer,
              (SELECT count(*)::int FROM visits a WHERE a.ip = t.ip AND a.ad_click_id IS NOT NULL) AS ad_clicks
         FROM visits t
        WHERE rtrim(t.path, '/') = ANY($1::text[])
          AND t.ip <> ALL($2::text[])
        ORDER BY t.created_at DESC
        LIMIT 100`,
        [TRAP_PATHS, IGNORED_IPS],
      ),
    ]);
    return {
      ips: ips.rows,
      clicks: clicks.rows,
      totalAdClicks: total.rows[0].n,
      trapVisits: trap.rows,
    };
  });
}
