import Image from "next/image";
import Link from "next/link";
import { Arrow, Tick, Icon, Eyebrow } from "@/components/icons";
import { SiteHeader, SiteFooter, CtaBand } from "@/components/site";
import { services, cases, steps, stats, chips, homeFaqs, proofBrands } from "@/lib/content";
import CountUp from "@/components/count-up";
import ContactSection from "@/components/contact-section";
import FaqSection from "@/components/faq";

const problems = [
  { n: "01", title: "Posting without a plan", text: "A 90-day content strategy built around what your buyers actually search and watch." },
  { n: "02", title: "Content nobody finishes", text: "Hooks, scripts and edits designed for retention, so every reel earns its views.", dark: true },
  { n: "03", title: "Followers, but no clients", text: "Comment-to-DM funnels and follow-ups that turn engagement into booked calls." },
];

const quotes = [
  { text: "Our Instagram went from dead to our number one source of bookings in three months.", role: "Café owner" },
  { text: "The reels they edit get more views in a day than we used to get in a month.", role: "Fitness coach", lime: true },
  { text: "The DM automation alone paid for the whole retainer in the first week.", role: "Real estate agent" },
];

const marquee = ["Social Media", "Reels & Video", "Paid Ads", "Automation", "Branding", "Websites"];
const logos = ["Brewhaus", "FITLAB", "nestify", "Glowé", "URBANLY", "Kraft & Co"];

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <SiteHeader />

        <p className="hero-kicker" id="top"><span aria-hidden="true" />Social media &amp; content agency for growing brands</p>

        <div className="hero-head">
          <h1 id="hero-title">Social media that <br className="br-desk" />brings you <mark>clients</mark></h1>
          <p className="hero-lede">We plan, shoot, edit and post your reels, run your ads and automate your DMs, so your followers turn into paying customers.</p>
        </div>

        <ul className="chips">
          {chips.map((c) => <li key={c}><Tick />{c}</li>)}
        </ul>

        <div className="hero-actions">
          <div>
            <div className="btn-row">
              <Link href="/contact" className="btn btn-lime">Get my free Instagram audit <Arrow /></Link>
              <Link href="/services" className="btn btn-ghost">See packages &amp; pricing <Arrow /></Link>
            </div>
            <p className="assurances">
              <span><Tick />Free 20-min call</span><span><Tick />No long contracts</span><span><Tick />Reply within 24h</span>
            </p>
          </div>
          <div className="proof">
            <ul className="dots" aria-label="Some of the brands we work with">
              {proofBrands.map((b) =>
                b.logo ? (
                  <li key={b.name}><Image src={b.logo} alt={b.name} width={44} height={44} /></li>
                ) : (
                  <li key={b.name} aria-hidden="true" />
                ),
              )}
            </ul>
            <p><strong>35+ brands</strong>trust us with their growth</p>
          </div>
        </div>

        <div className="hero-media">
          <Image src="/images/hero.jpg" alt="The team filming and editing a reel at a shared desk. 45M+ views generated." width={1500} height={650} priority sizes="(min-width: 1440px) 1200px, 92vw" />
          <a href="https://wa.me/910000000000" className="whatsapp" aria-label="Chat on WhatsApp">
            <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 20.5l1.4-4.2A8.5 8.5 0 1 1 8 19.3z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><path d="M9 8.6c.2 2.9 2.4 5.6 5.9 6.3l1.1-1.3-1.9-1-.9.8c-1-.4-2.1-1.6-2.5-2.5l.8-.9-1-1.9z" fill="currentColor" /></svg>
          </a>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <div key={k} className="marquee-set">
              {marquee.map((m) => <span key={m}>{m}<b>✷</b></span>)}
            </div>
          ))}
        </div>
      </div>

      <section className="stats-wrap" aria-label="Results in numbers">
        <div className="stats">
          {stats.map(([n, u, l]) => (
            <div key={l}><p className="stat"><CountUp to={n} /><span>{u}</span></p><p className="stat-label">{l}</p></div>
          ))}
        </div>
        <p className="trusted">Trusted by fast-growing brands</p>
        <ul className="logos">{logos.map((l) => <li key={l}>{l}</li>)}</ul>
      </section>

      <section id="about" className="section light" aria-labelledby="problems-title">
        <div className="sec-head">
          <div>
            <Eyebrow>Why brands come to us</Eyebrow>
            <h2 id="problems-title">Your content problems,<br className="br-desk" /> solved properly.</h2>
          </div>
          <p className="sec-lede">Most brands post a lot and grow a little. We fix the three things that hold them back — no plan, content nobody finishes, and followers who never become clients.</p>
        </div>
        <div className="problems">
          <Image src="/images/planning-wall.jpg" alt="A strategist pointing at a content plan pinned to a wall" width={1120} height={916} sizes="(min-width: 1440px) 560px, (min-width: 900px) 40vw, 92vw" />
          <div className="problem-list">
            {problems.map((p) => (
              <article key={p.n} className={p.dark ? "problem dark" : "problem"}>
                <span className="num">{p.n}</span>
                <div><h3>{p.title}</h3><p>{p.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="section tint" aria-labelledby="services-title">
        <div className="sec-head top">
          <div>
            <Eyebrow>What we do</Eyebrow>
            <h2 id="services-title">Everything your brand needs<br className="br-desk" /> to grow, under one roof.</h2>
          </div>
          <div className="sec-side">
            <p className="sec-lede">Pick one service or let us run the whole engine. Either way, you get one team and one plan.</p>
            <Link href="/services" className="btn btn-dark">Explore all services <Arrow /></Link>
          </div>
        </div>
        <div className="services">
          {services.map((s) => (
            <article key={s.name} className={"dark" in s && s.dark ? "service dark" : "service"}>
              <div className="service-top">
                <span className="service-icon"><Icon name={s.icon} /></span>
                <Link href={`/services/${s.slug}`} className="service-arrow" aria-label={`Learn more about ${s.name}`}><Arrow /></Link>
              </div>
              <h3><Link href={`/services/${s.slug}`}>{s.name}</Link></h3>
              <p>{s.text}</p>
              <ul>{s.points.map((p) => <li key={p}><span><Tick /></span>{p}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <CtaBand />

      <section id="work" className="section white" aria-labelledby="work-title">
        <div className="sec-head">
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <h2 id="work-title">Results we’re proud of.</h2>
          </div>
          <Link href="/work" className="btn btn-dark">See all our work <Arrow /></Link>
        </div>
        <div className="cases">
          {cases.map((c) => (
            <article key={c.name} className="case">
              <Image src={c.img} alt={`${c.alt}. Result: ${c.metric} ${c.metricLabel.toLowerCase()}`} width={1176} height={800} sizes="(min-width: 1440px) 588px, (min-width: 900px) 46vw, 92vw" />
              <div className="case-foot">
                <div><h3><Link href={`/work/${c.slug}`}>{c.name}</Link></h3><p>{c.tags}</p></div>
                <Link href={`/work/${c.slug}`} className="case-arrow" aria-label={`Open case study: ${c.name}`}><Arrow /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="process" className="section dark-sec" aria-labelledby="process-title">
        <div className="sec-head">
          <div>
            <Eyebrow>How we work</Eyebrow>
            <h2 id="process-title">Four steps from first call to<br className="br-desk" /> a full calendar.</h2>
          </div>
          <p className="sec-lede">No guesswork and no long contracts. You always know what is happening and why.</p>
        </div>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.n} style={{ "--fill": `${(i + 1) * 25}%` } as React.CSSProperties}>
              <p className="step-n">{s.n}</p><h3>{s.title}</h3><p>{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="love">
          <Eyebrow>Client love</Eyebrow>
          <h2>Don’t take our word for it.</h2>
          <div className="quotes">
            {quotes.map((q) => (
              <figure key={q.role} className={q.lime ? "quote lime" : "quote"}>
                <div className="quote-top"><span role="img" aria-label="5 out of 5 stars">★★★★★</span><span aria-hidden="true" className="qmark">“</span></div>
                <blockquote>“{q.text}”</blockquote>
                <figcaption><span className="avatar" aria-hidden="true" /><span><strong>Client Name</strong><small>{q.role}</small></span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <FaqSection faqs={homeFaqs} />

      <ContactSection />

      <SiteFooter />
    </>
  );
}
