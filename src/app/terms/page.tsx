import LegalPage from "@/components/legal";
import { legal } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: legal.terms.title, description: legal.terms.description, path: "/terms" });

export default function TermsPage() {
  return <LegalPage doc="terms" path="/terms" />;
}
