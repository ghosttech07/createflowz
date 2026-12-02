import LegalPage from "@/components/legal";
import { legal } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: legal.privacy.title, description: legal.privacy.description, path: "/privacy" });

export default function PrivacyPage() {
  return <LegalPage doc="privacy" path="/privacy" />;
}
