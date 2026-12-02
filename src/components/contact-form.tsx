"use client";

import { useRef, useState } from "react";
import { Arrow } from "./icons";
import { chips, site } from "@/lib/content";

type Status = "idle" | "sending" | "sent" | "fallback";

export default function ContactForm() {
  const shownAt = useRef(Date.now());
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [name, setName] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setError("");
    setStatus("sending");
    setName(f.name);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, elapsed: Date.now() - shownAt.current }),
      });
      if (res.ok) return setStatus("sent");
      if (res.status === 400) {
        setError(((await res.json()) as { error?: string }).error ?? "Please check your details.");
        return setStatus("idle");
      }
    } catch {
      // network error: fall through to the email fallback
    }
    // Backend not set up yet, or down: open the visitor's email app with their details so the lead isn't lost.
    const body = `Name: ${f.name}\nEmail: ${f.email}\nService: ${f.service}\nInstagram handle or website: ${f.handle || "(not given)"}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Audit request: ${f.name}`)}&body=${encodeURIComponent(body)}`;
    setStatus("fallback");
  }

  if (status === "sent" || status === "fallback") {
    return (
      <div className="form form-done" role="status" aria-live="polite">
        <h3>{status === "sent" ? `Thanks, ${name.split(" ")[0] || "there"}!` : "One more step"}</h3>
        <p>
          {status === "sent"
            ? "We’ve got your details. Expect your short video audit within 24 hours, then we’ll book your 20-minute call."
            : `Your email app should have opened with your details. If it didn’t, send them to ${site.email} and we’ll reply within 24 hours.`}
        </p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>Name *<input name="name" type="text" placeholder="Your name" required maxLength={100} autoComplete="name" /></label>
      <label>Email *<input name="email" type="email" placeholder="you@brand.com" required maxLength={200} autoComplete="email" /></label>
      <label>What do you need? *
        <select name="service" required defaultValue="">
          <option value="" disabled>Select a service</option>
          {chips.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label>Instagram handle or website<textarea name="handle" placeholder="@yourbrand" rows={3} maxLength={300} /></label>
      <label className="hp" aria-hidden="true">Company<input name="company" type="text" tabIndex={-1} autoComplete="off" /></label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" className="btn btn-dark" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : <>Send me my free audit <Arrow /></>}
      </button>
      <p className="form-note">We reply within 24 hours. No spam, ever.</p>
    </form>
  );
}
