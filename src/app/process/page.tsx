import Link from "next/link";
import { Arrow, Tick, Icon } from "@/components/icons";
import { PageHero, CtaBand, SiteFooter, WhatsApp } from "@/components/site";
import { steps, flows } from "@/lib/content";
import JsonLd from "@/components/json-ld";
import { pageMeta, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our process",
  description: "How Createflowz manages social media, builds your brand, shoots and posts reels, runs ads, automates DMs and builds websites, step by step.",
  path: "/process",
});

const weHandle = [
  "Strategy, calendars and every piece of content",
  "Shoot days, editing, captions and covers",
  "Posting, community replies and first-hour engagement",
  "Ads, automations, tracking and monthly reports",
];
const youHandle = [
  "A 30-minute kickoff call and access to your accounts",
  "Approving the month’s content (about 20 minutes)",
  "Being available for one shoot day a month",
  "Calling back the leads we send you",
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        title={<>How we turn your social media into <mark>clients</mark></>}
        lede="Every service follows a clear process, so you always know what happens next, who is doing it and what you need to do. Pick a service to see how it works."
      >
        <nav className="jump" aria-label="Jump to a service">
          {flows.map((f) => <a key={f.id} href={`#${f.id}`}>{f.title.replace("How we ", "").replace(/^./, (c) => c.toUpperCase())} <Arrow /></a>)}
        </nav>
      </PageHero>

      <section className="section on-dark overview" aria-labelledby="overview-title">
        <h2 id="overview-title">Four steps, whatever you hire us for.</h2>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.n} style={{ "--fill": `${(i + 1) * 25}%` } as React.CSSProperties}>
              <p className="step-n">{s.n}</p><h3>{s.title}</h3><p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {flows.map((f, i) => (
        <section key={f.id} id={f.id} className={`section ${i % 2 ? "tint" : "white"}`} aria-labelledby={`${f.id}-title`}>
          <div className="flow">
            <div className="flow-intro">
              <span className="flow-icon"><Icon name={f.icon} /></span>
              <h2 id={`${f.id}-title`}>{f.title}</h2>
              <p className="lead">{f.intro}</p>
              <div className="flow-get">
                <p className="label">What you get</p>
                <ul className="ticks">{f.get.map((g) => <li key={g}><span><Tick /></span>{g}</li>)}</ul>
              </div>
            </div>
            <ol className="stages">
              {f.stages.map((s) => (
                <li key={s.title}>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    {s.when && <span className="when">{s.when}</span>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ))}

      <section className="section on-dark" aria-labelledby="split-title">
        <h2 id="split-title">What we take care of, and what we need from you.</h2>
        <p className="lead">Most clients spend under an hour a week with us. The rest is on our side.</p>
        <div className="split">
          <div className="we">
            <h3>We take care of</h3>
            <ul className="ticks">{weHandle.map((w) => <li key={w}><span><Tick /></span>{w}</li>)}</ul>
          </div>
          <div className="you">
            <h3>You provide</h3>
            <ul className="ticks">{youHandle.map((w) => <li key={w}><span><Tick /></span>{w}</li>)}</ul>
          </div>
        </div>
        <p className="split-cta"><Link href="/contact" className="btn btn-lime">Start with a free audit <Arrow /></Link></p>
      </section>

      <CtaBand title="Want to see it for your brand?" text="Book a free Instagram audit. We’ll walk you through the plan we’d run for you, in a 20-minute call." />
      <JsonLd data={breadcrumbLd([{ name: "Process", path: "/process" }])} />
      <SiteFooter />
      <WhatsApp />
    </>
  );
}
