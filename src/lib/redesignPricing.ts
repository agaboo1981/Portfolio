export type PricingTier = {
  id: string;
  name: string;
  startingPriceNgn: number;
  summary: string;
  bestFor: string;
  highlights: string[];
};

export type StorefrontExample = {
  title: string;
  what: string;
  built: string;
  stack: string;
  image: string;
  imageAlt: string;
  liveUrl: string;
  githubUrl: string;
};

export type PricingFaq = {
  question: string;
  answer: string;
};

export const SITE_URL = "https://www.agaboo.me";
export const PRICING_PATH = "/ecommerce-redesign-pricing";
export const PRICING_URL = `${SITE_URL}${PRICING_PATH}`;
export const CONTACT_EMAIL = "giganticjosha@gmail.com";
export const STARTING_PRICE_NGN = 350_000;
export const TYPICAL_RANGE_MAX_NGN = 900_000;

export function formatNaira(amount: number): string {
  return `₦${Math.round(amount).toLocaleString("en-NG")}`;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "small-store-refresh",
    name: "Small online store refresh",
    startingPriceNgn: STARTING_PRICE_NGN,
    summary:
      "A front-end redesign for an existing small online store that keeps your current product catalogue intact.",
    bestFor:
      "Shops with an existing catalogue that need a cleaner layout, faster mobile loading, and better search indexing without rebuilding from scratch.",
    highlights: [
      "Existing product catalogue, descriptions, and categories preserved",
      "Responsive Next.js, TypeScript, and Tailwind CSS storefront rebuild",
      "Optimised product image loading for mobile connections",
      "Accessible product pages with semantic HTML and search indexing setup",
      "Deployment (e.g. Vercel) and full source handover on GitHub",
    ],
  },
  {
    id: "larger-catalogue-custom",
    name: "Larger catalogue & custom engineering",
    startingPriceNgn: 650_000,
    summary:
      "For online stores that need a storefront refresh alongside custom filtering, search, or backend and database integration.",
    bestFor:
      "Growing catalogues that require custom API work, database schema integration, or interactive tooling beyond a front-end refresh.",
    highlights: [
      "Everything in the small online store refresh",
      "Custom catalogue filtering, sorting, and interactive product views",
      "Backend API or database integration (Node.js, FastAPI, PostgreSQL, or MongoDB)",
      "Optional AI integration scoped to clear product or search use cases",
    ],
  },
];

export const INCLUDED_IN_STARTING_PRICE: {
  title: string;
  detail: string;
}[] = [
  {
    title: "Existing catalogue preserved",
    detail:
      "Your current product listings, titles, descriptions, and category structure are carried over into the refreshed storefront so you do not re-enter inventory from scratch.",
  },
  {
    title: "Responsive storefront redesign",
    detail:
      "A redesigned front end built with JavaScript, TypeScript, React, Next.js, and Tailwind CSS so the shop works cleanly on phones and desktop screens.",
  },
  {
    title: "Optimised product image loading",
    detail:
      "Responsive image sizing and optimised loading so catalogue grids and product pages stay fast on everyday mobile connections in Lagos and across Nigeria.",
  },
  {
    title: "Accessible product pages",
    detail:
      "Strict semantic HTML, readable typography, clear hierarchy, and keyboard-accessible product views.",
  },
  {
    title: "Search indexing & technical SEO",
    detail:
      "Clean page titles, meta descriptions, semantic headings, sitemap setup, and indexable product markup so search engines can crawl your storefront.",
  },
  {
    title: "Deployment & code handover",
    detail:
      "Production deployment (for example on Vercel) and clean source code handed over in a GitHub repository.",
  },
];

export const QUOTED_SEPARATELY: string[] = [
  "Domain registration and ongoing hosting renewals (billed directly by your provider)",
  "New product photography, copywriting, or building a product catalogue from scratch",
  "Custom backend services, database migrations, or AI integrations beyond the storefront refresh",
];

export const STOREFRONT_EXAMPLES: StorefrontExample[] = [
  {
    title: "Vogue",
    what: "A fashion e-commerce storefront.",
    built:
      "Built the responsive Next.js front end with image optimisation and search indexing.",
    stack: "Next.js · Tailwind · Vercel",
    image: "/projects/vogue.png",
    imageAlt: "Vogue fashion e-commerce storefront built with Next.js",
    liveUrl: "https://vogue-teal.vercel.app/",
    githubUrl: "https://github.com/agaboo1981/vogue",
  },
  {
    title: "La Dolce Vita",
    what: "An Italian e-commerce catalogue.",
    built:
      "Built the Next.js catalogue with optimised image loading and accessible product pages.",
    stack: "Next.js · Tailwind · Vercel",
    image: "/projects/la-dolce-vita.png",
    imageAlt: "La Dolce Vita e-commerce product catalogue built with Next.js",
    liveUrl: "https://ladolcevita-seven.vercel.app/",
    githubUrl: "https://github.com/agaboo1981/ladolcevita",
  },
];

export const PRICING_FAQS: PricingFaq[] = [
  {
    question:
      "How much does an ecommerce website redesign cost in Lagos, Nigeria?",
    answer: `For a small online store in Lagos, a front-end refresh that keeps your existing product catalogue starts from ${formatNaira(STARTING_PRICE_NGN)}. Broader redesigns with larger catalogues or custom API and database work typically fall between ${formatNaira(650_000)} and ${formatNaira(TYPICAL_RANGE_MAX_NGN)}+, with the final figure confirmed after reviewing your current site.`,
  },
  {
    question:
      "Can you refresh my shop's website while keeping the existing catalogue?",
    answer:
      "Yes. The starting scope is specifically for refreshing the storefront design, mobile responsiveness, image loading, and search indexing while keeping your existing product catalogue intact.",
  },
  {
    question: "What technology do you use to rebuild online storefronts?",
    answer:
      "Storefront front ends are built with JavaScript, TypeScript, React, Next.js, and Tailwind CSS, typically hosted on Vercel. When backend or data work is required, I use Node.js, FastAPI, PostgreSQL, or MongoDB.",
  },
  {
    question: "How do I request a storefront redesign quote?",
    answer: `Email ${CONTACT_EMAIL} with your current website link, rough catalogue size, and what you want refreshed. Joshua Adesina is based in Lagos, Nigeria, available for projects, and replies within two days.`,
  },
];

export function buildPricingJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PRICING_URL}#webpage`,
        url: PRICING_URL,
        name: "Ecommerce Website Redesign Cost in Lagos, Nigeria — Joshua Adesina",
        description: `Freelance ecommerce website redesign in Lagos, Nigeria starting from ${formatNaira(STARTING_PRICE_NGN)}. Refresh your small online store while keeping its existing product catalogue.`,
        isPartOf: { "@id": `${SITE_URL}/#services` },
      },
      {
        "@type": "Service",
        "@id": `${PRICING_URL}#service`,
        name: "Ecommerce Website Redesign (Small Online Store Refresh)",
        serviceType: "Website redesign",
        description: `Freelance ecommerce website redesign in Lagos, Nigeria starting from ${formatNaira(STARTING_PRICE_NGN)} for refreshing a small online store while keeping its existing catalogue.`,
        provider: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: "Joshua Adesina",
          url: `${SITE_URL}/`,
          email: CONTACT_EMAIL,
        },
        areaServed: [
          { "@type": "City", name: "Lagos" },
          { "@type": "Country", name: "Nigeria" },
        ],
        offers: {
          "@type": "Offer",
          price: String(STARTING_PRICE_NGN),
          priceCurrency: "NGN",
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: STARTING_PRICE_NGN,
            priceCurrency: "NGN",
          },
          availability: "https://schema.org/InStock",
          url: PRICING_URL,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${PRICING_URL}#faq`,
        mainEntity: PRICING_FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PRICING_URL}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Joshua Adesina",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Ecommerce Website Redesign Pricing",
            item: PRICING_URL,
          },
        ],
      },
    ],
  };
}
