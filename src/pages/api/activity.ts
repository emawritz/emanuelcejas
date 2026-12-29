import type { APIRoute } from "astro";

export const prerender = false;

const USER = "emawritz";

// ponytail: parses GitHub's public contributions HTML; swap to GraphQL + token if the markup changes.
export const GET: APIRoute = async () => {
  try {
    const res = await fetch(`https://github.com/users/${USER}/contributions`);
    if (!res.ok) throw new Error(`github ${res.status}`);
    const html = await res.text();

    const counts = new Map<string, number>();
    for (const m of html.matchAll(/for="([^"]+)"[^>]*>(\d+|No) contributions?/g)) {
      counts.set(m[1], m[2] === "No" ? 0 : Number(m[2]));
    }
    const days = [...html.matchAll(/data-date="(\d{4}-\d{2}-\d{2})" id="([^"]+)" data-level="(\d)"/g)]
      .map((m) => ({ d: m[1], c: counts.get(m[2]) ?? 0, l: Number(m[3]) }))
      .sort((a, b) => a.d.localeCompare(b.d));
    if (days.length === 0) throw new Error("no days parsed");

    const total = days.reduce((s, x) => s + x.c, 0);
    const week = days.slice(-7).reduce((s, x) => s + x.c, 0);
    let streak = 0;
    for (let i = days.length - 1; i >= 0; i--) {
      if (days[i].c > 0) streak++;
      else if (i < days.length - 1) break; // today can still be empty
    }

    return new Response(JSON.stringify({ total, week, streak, days }), {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (err) {
    console.error("[activity]", err);
    return new Response(JSON.stringify({ error: "unavailable" }), {
      status: 502,
      headers: { "Content-Type": "application/json", "Cache-Control": "s-maxage=300" },
    });
  }
};
