// Pings IndexNow (Bing, Yandex, Seznam...) with every URL in the sitemap. Run after a deploy: pnpm indexnow
const KEY = "8bd85464bf76597173a0ac2d6650c005";
const HOST = "emanuelcejas.vercel.app";
const xml = await (await fetch(`https://${HOST}/sitemap-0.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urlList.length === 0) throw new Error("sitemap returned no URLs");
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} — ${urlList.length} URLs`);
if (!res.ok && res.status !== 202) process.exit(1);
