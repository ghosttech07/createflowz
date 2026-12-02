import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import "./pages.css";
import JsonLd from "@/components/json-ld";
import { site } from "@/lib/content";
import { organizationLd } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

// Search Console / Bing Webmaster verification: set these env vars to the codes those tools give you, then redeploy.
const google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const bing = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", title: site.title, description: site.description, url: "/", siteName: site.name },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  verification: { google, other: bing ? { "msvalidate.01": bing } : undefined },
};

export const viewport: Viewport = {
  themeColor: "#0e0e0d",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable}`}>
      <body>
        {children}
        <JsonLd data={organizationLd()} />
      </body>
    </html>
  );
}
