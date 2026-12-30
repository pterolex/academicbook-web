import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { SITE_URL } from "@/lib/env";
import { toJsonLd } from "@/lib/json-ld";
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo";
import { SHOP } from "@/lib/shop";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: "%s — Академкнига",
  },
  description: SITE_DESCRIPTION,
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "BookStore",
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  logo: absoluteUrl("/logo.gif"),
  telephone: SHOP.phoneE164,
  email: SHOP.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: SHOP.street,
    addressLocality: "Київ",
    addressCountry: "UA",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: `${SHOP.weekdays.opens}:00`,
      closes: `${SHOP.weekdays.closes}:00`,
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: `${SHOP.saturday.opens}:00`,
      closes: `${SHOP.saturday.closes}:00`,
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <body>
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD, escaped by toJsonLd
          dangerouslySetInnerHTML={{ __html: toJsonLd(orgJsonLd) }}
          type="application/ld+json"
        />
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
