// Validation for the audit form. Pure, so it can be tested without a server.
export type Contact = { name: string; email: string; service: string; handle: string };
export type ContactResult = { ok: true; spam: boolean; data: Contact } | { ok: false; error: string };

const MIN_FILL_MS = 2500; // a human takes longer than this to fill in the form
const oneLine = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");

export function validateContact(input: unknown, services: readonly string[]): ContactResult {
  if (typeof input !== "object" || input === null) return { ok: false, error: "Invalid request." };
  const b = input as Record<string, unknown>;
  const data: Contact = {
    name: oneLine(b.name, 100),
    email: oneLine(b.email, 200),
    service: oneLine(b.service, 100),
    handle: typeof b.handle === "string" ? b.handle.trim().slice(0, 300) : "",
  };
  if (!data.name) return { ok: false, error: "Please enter your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return { ok: false, error: "Please enter a valid email address." };
  if (!services.includes(data.service)) return { ok: false, error: "Please choose a service." };
  // Spam traps: the hidden "company" field must stay empty and the form must not be submitted instantly.
  const spam = oneLine(b.company, 10) !== "" || !(typeof b.elapsed === "number" && b.elapsed >= MIN_FILL_MS);
  return { ok: true, spam, data };
}
