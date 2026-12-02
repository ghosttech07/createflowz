// Checks the raw HTML (what Google and AI crawlers read) of every page in the sitemap.
// Usage: node scripts/check-seo.mjs [baseUrl] [canonicalOrigin]
//   node scripts/check-seo.mjs http://localhost:3302
//   node scripts/check-seo.mjs https://createflowz.vercel.app
const base = (process.argv[2] ?? "http://localhost:3302").replace(/\/$/, "");
const origin = (process.argv[3] ?? "https://createflowz.vercel.app").replace(/\/$/, ""); // what canonical/OG URLs should start with
let failures = 0;
const fail = (where, msg) => { failures++; console.log(`  ✗ ${where}: ${msg}`); };

const get = async (path) => { const r = await fetch(base + path); return { status: r.status, text: await r.text() }; };

// ---- robots, sitemap, llms
const robots = await get("/robots.txt");
if (robots.status !== 200) fail("/robots.txt", `status ${robots.status}`);
for (const bot of ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"]) if (!robots.text.includes(bot)) fail("/robots.txt", `missing ${bot}`);
if (!robots.text.includes(`${origin}/sitemap.xml`)) fail("/robots.txt", "sitemap line missing");

const sitemap = await get("/sitemap.xml");
if (sitemap.status !== 200) fail("/sitemap.xml", `status ${sitemap.status}`);
const urls = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urls.every((u) => u.startsWith(origin))) fail("/sitemap.xml", "URL not on the site origin (localhost fallback?)");
if (!/<lastmod>/.test(sitemap.text)) fail("/sitemap.xml", "no lastmod");
if ((await get("/llms.txt")).status !== 200) fail("/llms.txt", "not served");

// ---- every page in the sitemap
const expectLd = (path) => {
  const t = ["ProfessionalService", "WebSite"];
  if (path !== "/") t.push("BreadcrumbList");
  if (path === "/" || path === "/services" || path === "/contact" || path.startsWith("/services/")) t.push("FAQPage");
  if (path.startsWith("/services/") && path !== "/services") t.push("Service");
  if (path.startsWith("/blog/")) t.push("Article");
  return t;
};
console.log(`${urls.length} pages in the sitemap`);
for (const u of urls) {
  const path = u.slice(origin.length) || "/";
  const { status, text: html } = await get(path);
  const bad = (m) => fail(path, m);
  if (status !== 200) { bad(`status ${status}`); continue; }

  // headings: one h1, no skipped levels
  const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  if (levels.filter((l) => l === 1).length !== 1) bad(`${levels.filter((l) => l === 1).length} h1 tags`);
  levels.forEach((l, i) => { if (i && l > levels[i - 1] + 1) bad(`heading jumps h${levels[i - 1]} -> h${l}`); });
  // images
  const noAlt = [...html.matchAll(/<img\b[^>]*>/g)].filter((m) => !/\balt=/.test(m[0]));
  if (noAlt.length) bad(`${noAlt.length} image(s) without alt`);
  // head tags
  const has = (re, label) => { if (!re.test(html)) bad(`missing ${label}`); };
  has(/<title>[^<]+<\/title>/, "title");
  has(/<meta name="description" content="[^"]{30,}"/, "meta description");
  const canon = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (canon !== `${origin}${path === "/" ? "" : path}`) bad(`canonical is ${canon}`);
  has(/property="og:title"/, "og:title");
  has(/property="og:description"/, "og:description");
  has(/property="og:url"/, "og:url");
  has(/property="og:image" content="https?:\/\//, "og:image (absolute)");
  has(/name="twitter:card" content="summary_large_image"/, "twitter:card");
  has(/name="twitter:image" content="https?:\/\//, "twitter:image (absolute)");
  // JSON-LD parses and has the right types
  const types = new Set();
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { const j = JSON.parse(m[1]); (j["@graph"] ?? [j]).forEach((n) => types.add(n["@type"])); } catch { bad("invalid JSON-LD"); }
  }
  for (const t of expectLd(path)) if (!types.has(t)) bad(`missing ${t} schema`);
  // real text in the HTML, and no dead in-page anchors
  const words = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  if (words < 100) bad(`only ${words} words in the HTML`);
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  for (const m of html.matchAll(/href="#([^"]*)"/g)) if (!m[1] || !ids.has(m[1])) bad(`dead anchor #${m[1]}`);
  console.log(`  ${path.padEnd(48)} h1:1 · ${levels.length} headings · ${words} words · schema: ${[...types].join(", ")}`);
}
console.log(failures ? `\n${failures} problem(s) found` : "\nAll checks passed");
process.exit(failures ? 1 : 0);
