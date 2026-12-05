import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import {
  CONTACT_EMAIL,
  INCLUDED_IN_STARTING_PRICE,
  PRICING_FAQS,
  PRICING_PATH,
  PRICING_TIERS,
  PRICING_URL,
  QUOTED_SEPARATELY,
  STARTING_PRICE_NGN,
  STOREFRONT_EXAMPLES,
  TYPICAL_RANGE_MAX_NGN,
  buildPricingJsonLd,
  formatNaira,
} from "@/lib/redesignPricing";

const BLUR =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAFAAgDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/ALAAH//Z";

const pageTitle = "Ecommerce Website Redesign Cost in Lagos — Joshua Adesina";
const pageDescription = `Freelance ecommerce website redesign in Lagos, Nigeria starting from ${formatNaira(STARTING_PRICE_NGN)}. Refresh your small online store while keeping its existing product catalogue.`;

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: PRICING_PATH,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: PRICING_URL,
    siteName: "Joshua Adesina",
    type: "website",
    locale: "en_NG",
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: pageDescription,
  },
};

const quoteMailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  "Ecommerce Website Redesign Quote"
)}`;

export default function EcommerceRedesignPricingPage() {
  const jsonLd = buildPricingJsonLd();

  return (
    <div className="bg-background min-h-svh text-text">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero: clear direct answer to ecommerce website redesign cost in Lagos, Nigeria */}
      <section className="page-shell mx-auto max-w-[1440px] pb-16 pt-12 sm:pt-16 lg:pb-24 lg:pt-20">
        <nav aria-label="Breadcrumb" className="mb-8 text-[14px] text-muted">
          <Link
            href="/"
            className="transition-colors duration-200 hover:text-ink"
          >
            Joshua Adesina
          </Link>
          <span aria-hidden="true" className="mx-2">
            /
          </span>
          <span className="text-text">Ecommerce Redesign Pricing</span>
        </nav>

        <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-8">
            <p className="text-[14px] font-medium text-muted">
              Lagos, Nigeria · Freelance Web Development
            </p>
            <h1 className="mt-3 font-display text-[clamp(34px,5.6vw,60px)] font-bold leading-[1.03] tracking-[-0.03em] text-ink">
              Ecommerce website redesign cost in Lagos, Nigeria
            </h1>
            <p className="mt-6 max-w-[58ch] text-[18px] leading-[1.55] text-text sm:text-[20px]">
              Refreshing a small online store while keeping its existing product
              catalogue starts from{" "}
              <strong className="font-semibold text-ink">
                {formatNaira(STARTING_PRICE_NGN)}
              </strong>
              . I rebuild the storefront front end in Next.js, TypeScript, and
              Tailwind CSS for mobile speed, accessible product pages, and clean
              search indexing — without forcing you to rebuild your product data
              from scratch.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={quoteMailto} className="btn-solid">
                Request a quote
              </a>
              <a
                href="#examples"
                className="inline-flex min-h-[48px] items-center text-[16px] font-medium text-muted underline decoration-1 underline-offset-8 transition-colors duration-200 hover:text-ink"
              >
                See live storefront examples
              </a>
            </div>
          </div>

          {/* Summary rail */}
          <aside className="bg-surface p-6 sm:p-8 lg:col-span-4 lg:self-start">
            <p className="text-[14px] font-medium text-muted">
              Small online store refresh
            </p>
            <p className="mt-2 font-display text-[clamp(36px,4vw,48px)] font-bold leading-none tracking-[-0.03em] text-ink">
              {formatNaira(STARTING_PRICE_NGN)}
            </p>
            <p className="mt-2 text-[14px] text-muted">
              Starting price · existing catalogue kept
            </p>

            <dl className="mt-6 space-y-4 border-t border-black/10 pt-5 text-[14px]">
              <div>
                <dt className="text-muted">Typical redesign budget</dt>
                <dd className="mt-0.5 font-medium text-ink">
                  {formatNaira(STARTING_PRICE_NGN)} –{" "}
                  {formatNaira(TYPICAL_RANGE_MAX_NGN)}
                </dd>
              </div>
              <div>
                <dt className="text-muted">Developer</dt>
                <dd className="mt-0.5 font-medium text-ink">
                  Joshua Adesina (agaboo.me)
                </dd>
              </div>
              <div>
                <dt className="text-muted">Location &amp; response</dt>
                <dd className="mt-0.5 font-medium text-ink">
                  Lagos, Nigeria · replies within two days
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* Budget tiers */}
      <section className="page-shell mx-auto max-w-[1440px] border-t border-black/10 py-16 lg:py-24">
        <div className="max-w-[44rem]">
          <h2 className="font-display text-[28px] font-bold tracking-[-0.02em] text-ink sm:text-[34px]">
            Rough budget by scope
          </h2>
          <p className="mt-3 text-[16px] text-muted">
            Two clear starting points for Lagos and Nigeria online stores. Final
            pricing is confirmed in writing after looking at your current site
            and product catalogue.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PRICING_TIERS.map((tier, index) => (
            <article
              key={tier.id}
              className={`flex flex-col justify-between p-6 sm:p-8 ${
                index === 0 ? "bg-surface" : "border border-black/10 bg-background"
              }`}
            >
              <div>
                <p className="text-[14px] text-muted">Starting from</p>
                <p className="mt-1 font-display text-[36px] font-bold leading-tight tracking-[-0.03em] text-ink sm:text-[42px]">
                  {formatNaira(tier.startingPriceNgn)}
                </p>
                <h3 className="mt-4 font-display text-[22px] font-bold tracking-[-0.02em] text-ink">
                  {tier.name}
                </h3>
                <p className="mt-2 text-[16px] leading-[1.55] text-text">
                  {tier.summary}
                </p>
                <p className="mt-3 text-[14px] leading-[1.55] text-muted">
                  {tier.bestFor}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-black/10 pt-5 text-[15px] leading-[1.5] text-text">
                  {tier.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[9px] h-1.5 w-1.5 shrink-0 bg-ink"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                    `Quote request: ${tier.name}`
                  )}`}
                  className={
                    index === 0
                      ? "btn-solid w-full sm:w-auto"
                      : "inline-flex min-h-[48px] items-center text-[16px] font-medium text-ink underline decoration-1 underline-offset-8 transition-colors duration-200 hover:text-muted"
                  }
                >
                  Ask about this scope
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* What the starting price includes */}
      <section className="page-shell mx-auto max-w-[1440px] border-t border-black/10 py-16 lg:py-24">
        <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-8">
            <h2 className="font-display text-[28px] font-bold tracking-[-0.02em] text-ink sm:text-[34px]">
              What the {formatNaira(STARTING_PRICE_NGN)} refresh includes
            </h2>
            <p className="mt-3 max-w-[56ch] text-[16px] text-muted">
              Scoped for small retail brands and shops that already have a
              working product catalogue and want a sharper, faster storefront
              without losing existing product information.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
              {INCLUDED_IN_STARTING_PRICE.map((item) => (
                <div key={item.title} className="border-t border-black/10 pt-4">
                  <h3 className="text-[16px] font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.55] text-text">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="bg-surface p-6 sm:p-8">
              <h3 className="font-display text-[20px] font-bold tracking-[-0.02em] text-ink">
                Quoted separately
              </h3>
              <p className="mt-2 text-[14px] leading-[1.55] text-muted">
                These items are not baked into the{" "}
                {formatNaira(STARTING_PRICE_NGN)} starting figure so small
                stores do not pay for work they do not need:
              </p>
              <ul className="mt-5 space-y-3 text-[15px] leading-[1.55] text-text">
                {QUOTED_SEPARATELY.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[10px] h-px w-3 shrink-0 bg-muted"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Live storefront examples: Vogue & La Dolce Vita */}
      <section
        id="examples"
        className="page-shell mx-auto max-w-[1440px] border-t border-black/10 py-16 lg:py-24"
      >
        <div className="max-w-[44rem]">
          <h2 className="font-display text-[28px] font-bold tracking-[-0.02em] text-ink sm:text-[34px]">
            Live storefront &amp; catalogue examples
          </h2>
          <p className="mt-3 text-[16px] text-muted">
            Two live Next.js e-commerce projects built by Joshua Adesina showing
            responsive layouts, image optimisation, search indexing, and
            accessible product pages.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2">
          {STOREFRONT_EXAMPLES.map((project) => (
            <article key={project.title} className="flex flex-col">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  placeholder="blur"
                  blurDataURL={BLUR}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-5 flex flex-1 flex-col justify-between">
                <div>
                  <h3 className="font-display text-[26px] font-bold leading-tight tracking-[-0.02em] text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-[16px] text-text">{project.what}</p>
                  <p className="mt-1 max-w-[58ch] text-[15px] leading-[1.55] text-text">
                    {project.built}
                  </p>
                  <p className="mt-3 text-[14px] text-muted">{project.stack}</p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[16px] font-medium text-ink underline decoration-1 underline-offset-4 transition-colors duration-200 hover:text-muted"
                  >
                    Live site ↗
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[15px] text-muted underline decoration-1 underline-offset-4 transition-colors duration-200 hover:text-ink"
                  >
                    Source ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="page-shell mx-auto max-w-[1440px] border-t border-black/10 py-16 lg:py-24">
        <h2 className="font-display text-[28px] font-bold tracking-[-0.02em] text-ink">
          Questions on pricing &amp; scope
        </h2>
        <dl className="mt-10 max-w-[44rem] space-y-8">
          {PRICING_FAQS.map((item) => (
            <div key={item.question}>
              <dt className="text-[16px] font-medium text-ink">
                {item.question}
              </dt>
              <dd className="mt-2 text-[16px] leading-[1.55] text-text">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Direct quote closing strip */}
      <section className="bg-inverse px-5 py-16 text-inverse-text sm:px-8 sm:py-20 md:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[14px] text-inverse-muted">
              Lagos, Nigeria · Available for projects
            </p>
            <h2 className="mt-2 font-display text-[clamp(28px,4vw,44px)] font-bold leading-[1.08] tracking-[-0.03em] text-inverse-text">
              Need a quote for your storefront?
            </h2>
            <p className="mt-3 max-w-[50ch] text-[16px] leading-[1.55] text-inverse-muted">
              Send your current shop link, rough product count, and what you
              want refreshed. I reply within two days.
            </p>
          </div>

          <a
            href={quoteMailto}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center bg-background px-6 text-[16px] font-medium text-ink no-underline transition-colors duration-200 hover:bg-surface"
          >
            Email {CONTACT_EMAIL}
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
