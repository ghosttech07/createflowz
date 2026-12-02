import JsonLd from "./json-ld";
import { Plus } from "./icons";
import { faqLd } from "@/lib/seo";
import type { Faq } from "@/lib/content";

// Accordion built on <details>: every answer is in the HTML, so crawlers and AI assistants read it without any clicks.
export default function FaqSection({ faqs, title = "Frequently asked questions", className = "section white" }: { faqs: Faq[]; title?: string; className?: string }) {
  return (
    <section className={className} aria-labelledby="faq-title">
      <div className="faq-wrap">
        <h2 id="faq-title">{title}</h2>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q} className="faq-item">
              <summary>
                <h3>{f.q}</h3>
                <span className="faq-toggle" aria-hidden="true"><Plus /></span>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={faqLd(faqs)} />
    </section>
  );
}
