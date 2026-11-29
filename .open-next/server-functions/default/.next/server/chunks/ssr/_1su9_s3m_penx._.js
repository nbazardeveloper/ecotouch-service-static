module.exports=[31411,a=>a.a(async(b,c)=>{try{var d=a.i(7997),e=a.i(82376),f=b([e]);[e]=f.then?(await f)():f;let i=[1,7,30,90];function g(a){return new Date(a).toLocaleString("en-US",{timeZone:"America/Chicago",dateStyle:"short",timeStyle:"short"})}async function h({searchParams:a}){let{days:b}=await a,c=i.includes(Number(b))?Number(b):7,f=await (0,e.K)(c);return(0,d.jsxs)("section",{className:"container mx-auto px-4 py-32 text-sm",children:[(0,d.jsx)("h1",{className:"mb-2 text-2xl font-bold",children:"Google Ads clicks by IP"}),(0,d.jsx)("p",{className:"mb-6 text-gray-500",children:"Paid clicks = landings with a gclid / gbraid / wbraid parameter. Times are Chicago time."}),(0,d.jsx)("div",{className:"mb-8 flex gap-2",children:i.map(a=>(0,d.jsx)("a",{href:`?days=${a}`,className:`rounded border px-3 py-1 ${a===c?"bg-black text-white dark:bg-white dark:text-black":""}`,children:1===a?"24 hours":`${a} days`},a))}),f?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)("p",{className:"mb-4 font-semibold",children:[f.totalAdClicks," paid clicks from ",f.ips.length," IPs"]}),(0,d.jsx)("h2",{className:"mb-2 text-lg font-bold",children:"Secret link visits"}),(0,d.jsxs)("p",{className:"mb-2 text-gray-500",children:["Everyone who opened"," ",e.d.map((a,b)=>(0,d.jsxs)("span",{children:[b>0&&" or ",(0,d.jsxs)("span",{className:"font-mono",children:[a,"/"]})]},a))," ","(all time). Red = the same IP also clicked the ads. Messenger link previews (TelegramBot, WhatsApp, facebookexternalhit…) show up here too — ignore those rows."]}),(0,d.jsx)("div",{className:"mb-12 overflow-x-auto",children:0===f.trapVisits.length?(0,d.jsx)("p",{children:"No one has opened the link yet."}):(0,d.jsxs)("table",{className:"w-full border-collapse text-left",children:[(0,d.jsx)("thead",{children:(0,d.jsxs)("tr",{className:"border-b",children:[(0,d.jsx)("th",{className:"p-2",children:"Time"}),(0,d.jsx)("th",{className:"p-2",children:"Page"}),(0,d.jsx)("th",{className:"p-2",children:"IP"}),(0,d.jsx)("th",{className:"p-2",children:"Paid clicks from this IP"}),(0,d.jsx)("th",{className:"p-2",children:"Device"})]})}),(0,d.jsx)("tbody",{children:f.trapVisits.map((a,b)=>(0,d.jsxs)("tr",{className:`border-b ${a.ad_clicks>0?"bg-red-50 dark:bg-red-950":""}`,children:[(0,d.jsx)("td",{className:"p-2 whitespace-nowrap",children:g(a.created_at)}),(0,d.jsx)("td",{className:"p-2 font-mono whitespace-nowrap",children:a.path}),(0,d.jsx)("td",{className:"p-2 font-mono",children:a.ip}),(0,d.jsx)("td",{className:"p-2 font-bold",children:a.ad_clicks}),(0,d.jsx)("td",{className:"max-w-md truncate p-2 text-gray-500",title:a.user_agent,children:a.user_agent})]},b))})]})}),(0,d.jsx)("h2",{className:"mb-2 text-lg font-bold",children:"IPs ranked by paid clicks"}),(0,d.jsx)("div",{className:"mb-12 overflow-x-auto",children:(0,d.jsxs)("table",{className:"w-full border-collapse text-left",children:[(0,d.jsx)("thead",{children:(0,d.jsxs)("tr",{className:"border-b",children:[(0,d.jsx)("th",{className:"p-2",children:"IP"}),(0,d.jsx)("th",{className:"p-2",children:"Paid clicks"}),(0,d.jsx)("th",{className:"p-2",children:"All page loads"}),(0,d.jsx)("th",{className:"p-2",children:"First seen"}),(0,d.jsx)("th",{className:"p-2",children:"Last seen"}),(0,d.jsx)("th",{className:"p-2",children:"Device (last)"})]})}),(0,d.jsx)("tbody",{children:f.ips.map(a=>(0,d.jsxs)("tr",{className:`border-b ${a.ad_clicks>=3?"bg-red-50 dark:bg-red-950":""}`,children:[(0,d.jsx)("td",{className:"p-2 font-mono",children:a.ip}),(0,d.jsx)("td",{className:"p-2 font-bold",children:a.ad_clicks}),(0,d.jsx)("td",{className:"p-2",children:a.visits}),(0,d.jsx)("td",{className:"p-2 whitespace-nowrap",children:g(a.first_seen)}),(0,d.jsx)("td",{className:"p-2 whitespace-nowrap",children:g(a.last_seen)}),(0,d.jsx)("td",{className:"max-w-md truncate p-2 text-gray-500",title:a.user_agent,children:a.user_agent})]},a.ip))})]})}),(0,d.jsx)("h2",{className:"mb-2 text-lg font-bold",children:"Latest paid clicks"}),(0,d.jsx)("div",{className:"overflow-x-auto",children:(0,d.jsxs)("table",{className:"w-full border-collapse text-left",children:[(0,d.jsx)("thead",{children:(0,d.jsxs)("tr",{className:"border-b",children:[(0,d.jsx)("th",{className:"p-2",children:"Time"}),(0,d.jsx)("th",{className:"p-2",children:"IP"}),(0,d.jsx)("th",{className:"p-2",children:"Clicks from this IP"}),(0,d.jsx)("th",{className:"p-2",children:"Landing page"}),(0,d.jsx)("th",{className:"p-2",children:"Device"})]})}),(0,d.jsx)("tbody",{children:f.clicks.map((a,b)=>(0,d.jsxs)("tr",{className:"border-b",children:[(0,d.jsx)("td",{className:"p-2 whitespace-nowrap",children:g(a.created_at)}),(0,d.jsx)("td",{className:"p-2 font-mono",children:a.ip}),(0,d.jsx)("td",{className:"p-2",children:a.ip_ad_clicks}),(0,d.jsx)("td",{className:"p-2",children:a.path}),(0,d.jsx)("td",{className:"max-w-md truncate p-2 text-gray-500",title:a.user_agent,children:a.user_agent})]},b))})]})})]}):(0,d.jsx)("p",{children:"DATABASE_URL is not configured — nothing is being recorded."})]})}a.s(["default",0,h,"dynamic",0,"force-dynamic","metadata",0,{title:"Ad click report",robots:{index:!1,follow:!1}}]),c()}catch(a){c(a)}},!1),21552,function(a){a.n(a.i(31411))},82376,a=>a.a(async(b,c)=>{try{var d=a.i(23862),e=b([d]);[d]=e.then?(await e)():e;let i=["/offer/5290c948f4","/permanent-lighting-installation-prices/q7r3k9"],j=["24.12.95.162"],k=!1;async function f(a){let b=process.env.DATABASE_URL;if(!b)return null;let c=new d.Client({connectionString:b,connectionTimeoutMillis:5e3});c.on("error",a=>console.error("[visitLog] connection error",a)),await c.connect();try{return await a(c)}finally{await c.end().catch(()=>void 0)}}async function g(a){k||(await a.query(`CREATE TABLE IF NOT EXISTS visits (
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
       CREATE INDEX IF NOT EXISTS visits_ip_idx ON visits (ip);`),k=!0)}async function h(a){return f(async b=>{await g(b);let[c,d,e,f]=await Promise.all([b.query(`SELECT ip,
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
        LIMIT 200`,[a,j]),b.query(`SELECT v.created_at, v.ip, v.path, v.user_agent,
              count(*) OVER (PARTITION BY v.ip)::int AS ip_ad_clicks
         FROM visits v
        WHERE v.ad_click_id IS NOT NULL
          AND v.created_at > now() - make_interval(days => $1)
          AND v.ip <> ALL($2::text[])
        ORDER BY v.created_at DESC
        LIMIT 300`,[a,j]),b.query(`SELECT count(*)::int AS n FROM visits
        WHERE ad_click_id IS NOT NULL AND created_at > now() - make_interval(days => $1)
          AND ip <> ALL($2::text[])`,[a,j]),b.query(`SELECT t.created_at, t.ip, t.path, t.user_agent, t.referer,
              (SELECT count(*)::int FROM visits a WHERE a.ip = t.ip AND a.ad_click_id IS NOT NULL) AS ad_clicks
         FROM visits t
        WHERE rtrim(t.path, '/') = ANY($1::text[])
          AND t.ip <> ALL($2::text[])
        ORDER BY t.created_at DESC
        LIMIT 100`,[i,j])]);return{ips:c.rows,clicks:d.rows,totalAdClicks:e.rows[0].n,trapVisits:f.rows}})}a.s(["d",0,i,"K",0,h]),c()}catch(a){c(a)}},!1)];

//# sourceMappingURL=_1su9_s3m_penx._.js.map