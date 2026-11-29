module.exports=[3469,e=>e.a(async(i,t)=>{try{var a=e.i(88558),r=i([a]);[a]=r.then?(await r)():r,e.s(["logVisit",()=>a.f]),t()}catch(e){t(e)}},!1),88558,e=>e.a(async(i,t)=>{try{var a=e.i(23862),r=i([a]);[a]=r.then?(await r)():r;let T=["24.12.95.162"],o=!1;async function n(e){let i=process.env.DATABASE_URL;if(!i)return null;let t=new a.Client({connectionString:i,connectionTimeoutMillis:5e3});t.on("error",e=>console.error("[visitLog] connection error",e)),await t.connect();try{return await e(t)}finally{await t.end().catch(()=>void 0)}}async function c(e){o||(await e.query(`CREATE TABLE IF NOT EXISTS visits (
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
       CREATE INDEX IF NOT EXISTS visits_ip_idx ON visits (ip);`),o=!0)}async function s(e){if(!(!process.env.DATABASE_URL||T.includes(e.ip)))try{await n(async i=>{await c(i),await i.query(`INSERT INTO visits (ip, path, query, ad_click_id, user_agent, referer)
         VALUES ($1, $2, $3, $4, $5, $6)`,[e.ip,e.path,e.query.slice(0,2e3),e.adClickId,e.userAgent.slice(0,500),e.referer.slice(0,500)]),.01>Math.random()&&await i.query("DELETE FROM visits WHERE created_at < now() - make_interval(days => $1)",[90])})}catch(e){e?.code==="42P01"&&(o=!1),console.error("[visitLog] failed to log visit",e)}}e.s(["f",0,s]),t()}catch(e){t(e)}},!1)];

//# sourceMappingURL=lib_visitLog_ts_0muhkgdf6441r._.js.map