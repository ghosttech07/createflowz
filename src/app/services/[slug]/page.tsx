import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Arrow, Tick, Icon } from "@/components/icons";
import { PageHero, CtaBand, SiteFooter, WhatsApp } from "@/components/site";
import FaqSection from "@/components/faq";
import JsonLd from "@/components/json-ld";
import { services, flows, serviceFaqs } from "@/lib/content";
import { pageMeta, breadcrumbLd, serviceLd } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMeta({ title: s.name, description: `${s.text} See what’s included, how we run it and how to book a free Instagram audit.`, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: { params: Params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  const flow = flows.find((f) => f.id === slug);
  if (!s || !flow) notFound();

  return (
    <>
      <PageHero title={s.name} lede={flow.intro}>
        <div className="hero-btns">
          <Link href="/contact" className="btn btn-lime">Get my free Instagram audit <Arrow /></Link>
          <Link href="/services" className="btn btn-ghost">All services <Arrow /></Link>
        </div>
      </PageHero>

      <section className="section white" aria-labelledby={`${s.slug}-title`}>
        <div className="flow">
          <div className="flow-intro">
            <span className="flow-icon"><Icon name={s.icon} /></span>
            <h2 id={`${s.slug}-title`}>{flow.title}</h2>
            <p className="lead">{s.text}</p>
            <div className="flow-get">
              <p className="label">What you get</p>
              <ul className="ticks">{flow.get.map((g) => <li key={g}><span><Tick /></span>{g}</li>)}</ul>
            </div>
          </div>
          <ol className="stages">
            {flow.stages.map((st) => (
              <li key={st.title}>
                <div>
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                  {st.when && <span className="when">{st.when}</span>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqSection faqs={serviceFaqs[s.slug] ?? []} title={`${s.name}: common questions`} className="section tint" />
      <CtaBand title={`Want help with ${s.name.toLowerCase()}?`} text="Book a free Instagram audit. We’ll show you what we’d do first, in a 20-minute call." />
      <JsonLd data={breadcrumbLd([{ name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }])} />
      <JsonLd data={serviceLd(s)} />
      <SiteFooter />
      <WhatsApp />
    </>
  );
}
