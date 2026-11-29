import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const siteUrl = "https://www.agaboo.me";
const title = "Joshua Adesina — Freelance Web Developer & AI Engineer";
const description =
  "Freelance web developer in Lagos, Nigeria. Website redesign, web apps in JavaScript, TypeScript and Next.js, AI integrations, plus presentation floor plans and 3D extension visuals.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Joshua Adesina",
    type: "website",
    locale: "en_NG",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: "Joshua Adesina",
  url: `${siteUrl}/`,
  email: "giganticjosha@gmail.com",
  jobTitle: "Freelance Web Developer",
  description:
    "Civil engineering student at Olabisi Onabanjo University in Nigeria. Freelance website redesign, web apps in JavaScript, TypeScript and Next.js, AI integrations, plus presentation floor plans and 3D extension visuals. Works in AI, JavaScript, TypeScript and Go; new to web3.",
  image: `${siteUrl}/assets/joshua.jpg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Olabisi Onabanjo University",
  },
  knowsAbout: [
    "JavaScript",
    "TypeScript",
    "Go",
    "AI",
    "Next.js",
    "Web application development",
    "Website redesign",
    "Presentation floor plans",
    "3D extension visuals",
  ],
  sameAs: [
    "https://github.com/agaboo1981",
    "https://www.linkedin.com/in/joshua-adesina-5884b6274",
    "https://x.com/Agabo07",
  ],
};

const professionalServiceJsonLd = {
  "@type": "ProfessionalService",
  "@id": `${siteUrl}/#services`,
  name: "Joshua Adesina",
  url: `${siteUrl}/`,
  email: "giganticjosha@gmail.com",
  image: `${siteUrl}/assets/joshua.jpg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  areaServed: {
    "@type": "Country",
    name: "Nigeria",
  },
  provider: { "@id": `${siteUrl}/#person` },
  knowsAbout: personJsonLd.knowsAbout,
  sameAs: personJsonLd.sameAs,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Freelance services",
    itemListElement: [
      { "@type": "Service", name: "Freelance website redesign" },
      {
        "@type": "Service",
        name: "Web applications in JavaScript, TypeScript, and Next.js",
      },
      { "@type": "Service", name: "AI integrations" },
      {
        "@type": "Service",
        name: "Presentation floor plans and 3D extension visuals",
      },
    ],
  },
};

const faqPageJsonLd = {
  "@type": "FAQPage",
  "@id": `${siteUrl}/#faq`,
  mainEntity: [
    {
      "@type": "Question",
      name: "Who is Joshua Adesina?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Joshua Adesina is a civil engineering student at Olabisi Onabanjo University in Nigeria, and a freelance web developer based in Lagos. He works in AI, JavaScript, TypeScript and Go, and is new to web3.",
      },
    },
    {
      "@type": "Question",
      name: "What freelance services does Joshua Adesina offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Freelance website redesign, web applications in JavaScript, TypeScript and Next.js, AI integrations, plus presentation floor plans and 3D extension visuals.",
      },
    },
    {
      "@type": "Question",
      name: "Where can I see his work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Selected work includes PayslipNG (https://payslipng.github.io) and Paytruth, a Solana USDC escrow (source: https://github.com/agaboo1981/paytruth, demo: https://agaboo1981.github.io/paytruth). He also collaborated on HimAI, where he worked on the backend and AI logic; that service is no longer running. His portfolio is at https://www.agaboo.me/ and his GitHub is https://github.com/agaboo1981.",
      },
    },
    {
      "@type": "Question",
      name: "How can I contact Joshua Adesina?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Email giganticjosha@gmail.com or use the contact section on https://www.agaboo.me/. He is based in Lagos, Nigeria, and is available for projects.",
      },
    },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [personJsonLd, professionalServiceJsonLd, faqPageJsonLd],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} antialiased`}
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Navbar />
        <main className="relative">{children}</main>
      </body>
    </html>
  );
}
