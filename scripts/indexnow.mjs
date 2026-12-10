// Tell Bing (and the other IndexNow search engines: Yandex, Seznam, Naver) which pages changed,
// so they recrawl them right away instead of waiting. Google doesn't use IndexNow.
//
// Run after a deploy has finished going live:
//   npm run indexnow                  pages whose sitemap lastmod is within the last 3 days
//   npm run indexnow -- --since 2026-12-01
//   npm run indexnow -- --all         every URL in the sitemap (after big changes, e.g. a domain fix)
//   npm run indexnow -- --dry-run     list what would be sent without sending
//
// The key file public/041155a577f6a435b41e4dd19b880844.txt must stay deployed: IndexNow fetches it to confirm we own the site.
// Expected responses: 200 (accepted) or 202 (accepted, key still being validated).

const HOST = "www.diazoffice.com";
const KEY = "041155a577f6a435b41e4dd19b880844";
const SITEMAP = `https://${HOST}/sitemap.xml`;

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const all = args.includes("--all");
const sinceArg = args[args.indexOf("--since") + 1];
const since = all
  ? null
  : args.includes("--since") && sinceArg
    ? new Date(sinceArg)
    : new Date(Date.now() - 3 * 24 * 60 * 60 * 1000);

const res = await fetch(SITEMAP);
if (!res.ok) throw new Error(`Couldn't fetch the sitemap: ${res.status}`);
const xml = await res.text();

// Each <url> block has a <loc> and usually a <lastmod>.
const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
  loc: (m[1].match(/<loc>([^<]+)<\/loc>/) || [])[1],
  lastmod: (m[1].match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1],
}));

const urls = entries
  .filter((e) => e.loc && (e.loc === `https://${HOST}` || e.loc.startsWith(`https://${HOST}/`)))
  .filter((e) => !since || !e.lastmod || new Date(e.lastmod) >= since)
  .map((e) => e.loc);

console.log(`${urls.length} of ${entries.length} sitemap URLs selected${since ? ` (changed since ${since.toISOString().slice(0, 10)})` : " (all)"}`);
if (urls.length === 0) process.exit(0);
if (dryRun) {
  console.log(urls.join("\n"));
  process.exit(0);
}

const submit = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList: urls.slice(0, 10000),
  }),
});
console.log(`IndexNow responded ${submit.status} ${submit.statusText}`);
if (submit.status !== 200 && submit.status !== 202) {
  console.log(await submit.text());
  process.exit(1);
}
