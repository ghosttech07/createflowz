import ContactForm from "./contact-form";
import { Eyebrow } from "./icons";
import { site } from "@/lib/content";

/** The lime "free audit" card: used on the homepage and on /contact. */
export default function ContactSection() {
  return (
    <section id="contact" className="contact-wrap" aria-labelledby="audit-title">
      <div className="contact">
        <div className="contact-copy">
          <Eyebrow>Let’s talk</Eyebrow>
          <h2 id="audit-title">Get your free<br /> Instagram audit.</h2>
          <p>Share your handle and goals. Within 24 hours we’ll send a short video audit and book a 20-minute call to walk you through it. No cost, no obligation.</p>
          <p className="contact-lines"><a href={`mailto:${site.email}`}>{site.email}</a><br />+91 00000 00000<br />Mon–Sat · 10am–7pm IST</p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
