import Link from "next/link";
import { Arrow, Icon } from "@/components/icons";
import { PageHero, CtaBand, SiteFooter, WhatsApp } from "@/components/site";
import FaqSection from "@/components/faq";
import JsonLd from "@/components/json-ld";
import { services, homeFaqs } from "@/lib/content";
import { pageMeta, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Services",
  description: "Social media management, reels and video editing, DM automation, paid ads, branding and websites: everything your brand needs to grow, under one roof.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title={<>Everything your brand needs to <mark>grow</mark></>}
        lede="Pick one service or let us run the whole engine. Either way, you get one team and one plan, and a free Instagram audit to start."
      />

      <section className="section tint" aria-labelledby="services-list-title">
        <h2 id="services-list-title">Six services, one team</h2>
        <p className="lead">Tap a service to see what’s included, how we run it step by step and the questions we hear most.</p>
        <div className="svc-rows">
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`}>
              <span className="flow-icon"><Icon name={s.icon} /></span>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
              <span className="go" aria-hidden="true"><Arrow /></span>
            </Link>
          ))}
        </div>
      </section>

      <FaqSection faqs={homeFaqs} />
      <CtaBand />
      <JsonLd data={breadcrumbLd([{ name: "Services", path: "/services" }])} />
      <SiteFooter />
      <WhatsApp />
    </>
  );
}
