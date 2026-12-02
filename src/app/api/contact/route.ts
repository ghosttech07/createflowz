import { validateContact } from "@/lib/contact";
import { chips, site } from "@/lib/content";

// Sends the audit request by email through Resend. Set these in Vercel / Cloudflare:
//   RESEND_API_KEY      (required)
//   CONTACT_TO_EMAIL    (optional, defaults to the site email)
//   CONTACT_FROM_EMAIL  (optional, e.g. "Createflowz <audit@yourdomain.com>" once the domain is verified in Resend)
// Without a key this returns 501 and the form falls back to opening the visitor's email app, so no lead is lost.
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  const result = validateContact(body, chips);
  if (!result.ok) return Response.json({ error: result.error }, { status: 400 });
  if (result.spam) return Response.json({ ok: true }); // look successful to bots, send nothing

  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ error: "not_configured" }, { status: 501 });

  const { name, email, service, handle } = result.data;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? `${site.name} <onboarding@resend.dev>`,
      to: [process.env.CONTACT_TO_EMAIL ?? site.email],
      reply_to: email,
      subject: `New audit request: ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nService: ${service}\nInstagram handle or website: ${handle || "(not given)"}`,
    }),
  });
  if (!res.ok) return Response.json({ error: "send_failed" }, { status: 502 });
  return Response.json({ ok: true });
}
