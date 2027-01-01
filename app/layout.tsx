import type { Metadata, Viewport } from "next";
import {
  Anton,
  Archivo,
  Barlow_Condensed,
  Caveat,
  JetBrains_Mono,
  Instrument_Serif,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { MEDIUM_URL, PROJECTS, SITE_URL } from "@/lib/data";
import "./globals.css";

// Only Archivo and Barlow appear in the first mobile screen. Preloading the
// rest delays the hero image.
const anton = Anton({
  variable: "--font-anton-v",
  weight: "400",
  subsets: ["latin"],
  preload: false,
});

const archivo = Archivo({
  variable: "--font-archivo-v",
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const barlow = Barlow_Condensed({
  variable: "--font-barlow-v",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat-v",
  weight: "600",
  subsets: ["latin"],
  preload: false,
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jet-v",
  weight: ["400", "500"],
  subsets: ["latin"],
  preload: false,
});

const instrument = Instrument_Serif({
  variable: "--font-iserif-v",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  preload: false,
});

const siteTitle = "Mohammed Maqsood Ahmed | Senior AI-Cloud Engineer";
const siteDescription =
  "Mohammed Maqsood Ahmed is a Senior AI-Cloud Engineer in Buffalo, NY, building edge inference for drones, LLM applications and AWS cloud platforms.";

// metadataBase lets relative URLs (canonical, OpenGraph) resolve to absolute.
// Override with NEXT_PUBLIC_SITE_URL for preview deploys.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Mohammed Maqsood Ahmed",
    "Maqsood Ahmed",
    "AI-Cloud Engineer",
    "Artificial Intelligence",
    "Large Language Models",
    "LLMs",
    "Edge Inference",
    "Cloud Systems",
    "Machine Learning",
    "MLOps",
  ],
  authors: [{ name: "Mohammed Maqsood Ahmed" }],
  creator: "Mohammed Maqsood Ahmed",
  openGraph: {
    type: "profile",
    title: siteTitle,
    description: siteDescription,
    siteName: "Mohammed Maqsood Ahmed, Portfolio",
    locale: "en_US",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0f0c",
  colorScheme: "dark",
};

const personId = `${SITE_URL}/#person`;

const personJsonLd = {
  "@type": "Person",
  "@id": personId,
  name: "Mohammed Maqsood Ahmed",
  alternateName: "Maqsood Ahmed",
  description: siteDescription,
  image: `${SITE_URL}/images/person-cutout.png`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Buffalo",
    addressRegion: "NY",
    addressCountry: "US",
  },
  worksFor: [
    { "@type": "Organization", name: "Kuiper Lab" },
    { "@type": "Organization", name: "IAIMS" },
  ],
  affiliation: { "@type": "CollegeOrUniversity", name: "University at Buffalo" },
  hasCredential: ["AWS Certified Solutions Architect", "Databricks Spark Developer"].map(
    (name) => ({ "@type": "EducationalOccupationalCredential", name })
  ),
  award: ["Best AI/ML, UB Hacking 2026", "Shooting Star Award, LTIMindtree, 2024"],
  jobTitle: "Senior AI-Cloud Engineer",
  email: "mailto:maqsoodhuman@gmail.com",
  url: SITE_URL,
  sameAs: [
    "https://linkedin.com/in/maqsoodhuman",
    "https://github.com/Maqsoodhuman",
    MEDIUM_URL,
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "Large Language Models",
    "Edge Inference",
    "Cloud Systems",
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Mohammed Maqsood Ahmed",
      inLanguage: "en-US",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: siteTitle,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": personId },
    },
    personJsonLd,
    {
      "@type": "ItemList",
      name: "Projects",
      itemListElement: PROJECTS.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": p.link.includes("arxiv.org") ? "ScholarlyArticle" : "CreativeWork",
          name: p.name,
          url: p.link,
          description: p.desc,
          dateCreated: p.year,
          contributor: { "@id": personId },
        },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${archivo.variable} ${barlow.variable} ${caveat.variable} ${jetbrains.variable} ${instrument.variable} antialiased`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
