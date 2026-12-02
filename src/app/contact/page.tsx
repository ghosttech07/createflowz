import { PageHero, SiteFooter, WhatsApp } from "@/components/site";
import ContactSection from "@/components/contact-section";
import FaqSection from "@/components/faq";
import JsonLd from "@/components/json-ld";
import { homeFaqs } from "@/lib/content";
import { pageMeta, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact",
  description: "Request your free Instagram audit. Share your handle and goals and we’ll send a short video audit within 24 hours, then book a 20-minute call.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        title={<>Let’s talk about your <mark>growth</mark></>}
        lede="Tell us about your brand. We’ll send a free video audit within 24 hours and book a 20-minute call to walk you through it. No cost, no obligation."
      />
      <ContactSection />
      <FaqSection faqs={homeFaqs} />
      <JsonLd data={breadcrumbLd([{ name: "Contact", path: "/contact" }])} />
      <SiteFooter />
      <WhatsApp />
    </>
  );
}
