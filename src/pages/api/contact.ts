import type { APIRoute } from "astro";

export const prerender = false;

const TO = "emanuel.cejas.ar@gmail.com";
const FROM = "Portfolio <onboarding@resend.dev>";
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;
const MAX_BODY = 4000;

const json = (status: number, data: object) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json" },
  });

export const POST: APIRoute = async ({ request }) => {
  const key = import.meta.env.RESEND_API_KEY;
  if (!key) {
    console.error("contact: RESEND_API_KEY missing");
    return json(500, { ok: false, error: "not_configured" });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json(400, { ok: false, error: "bad_request" });
  }

  // Honeypot: bots fill every field; humans never see this one.
  if (String(form.get("website") ?? "")) return json(200, { ok: true });

  const email = String(form.get("email") ?? "").trim();
  const body = String(form.get("body") ?? "").trim();
  if (!EMAIL_RE.test(email) || !body || body.length > MAX_BODY) {
    return json(422, { ok: false, error: "invalid" });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      reply_to: email,
      subject: `Portfolio: mensaje de ${email}`,
      text: `${body}\n\n— ${email}`,
    }),
  });

  if (!res.ok) {
    console.error("contact: resend failed", res.status, await res.text());
    return json(502, { ok: false, error: "send_failed" });
  }
  return json(200, { ok: true });
};
