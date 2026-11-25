import type { Metadata, Viewport } from "next";
import { Amiri, Newsreader, Noto_Nastaliq_Urdu, Public_Sans } from "next/font/google";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { site } from "@/lib/site";
import "./globals.css";

const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-serif",
  display: "swap",
});
const sans = Public_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const urdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-urdu",
  display: "swap",
  preload: false,
});
const arabic = Amiri({
  subsets: ["arabic"],
  weight: ["400"],
  variable: "--font-arabic",
  display: "swap",
  preload: false,
});

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: {
    default: `${site.name} | School, Academy and Test Series in Chiniot`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Bismillah Academy",
    "Bismillah Educational Complex",
    "test series Punjab boards",
    "academy in Bhowana",
    "academy in Chiniot",
    "military college test preparation",
  ],
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: site.fullName,
    description: site.description,
  },
};

export const viewport: Viewport = { themeColor: "#0d1a33" };

const schema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.fullName,
  alternateName: [site.name, site.formalName],
  telephone: site.phoneIntl,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: "Bhowana",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  sameAs: [site.facebookPage, site.facebookGroup],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} ${urdu.variable} ${arabic.variable}`}
    >
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </body>
    </html>
  );
}
