import test from "node:test";
import assert from "node:assert/strict";
import {
  PRICING_FAQS,
  PRICING_TIERS,
  PRICING_URL,
  STARTING_PRICE_NGN,
  STOREFRONT_EXAMPLES,
  buildPricingJsonLd,
  formatNaira,
} from "./redesignPricing";

test("formatNaira formats naira values cleanly with currency symbol", () => {
  assert.equal(formatNaira(350_000), "₦350,000");
  assert.equal(formatNaira(650_000), "₦650,000");
  assert.equal(formatNaira(900_000), "₦900,000");
});

test("starting price and confirmed storefront examples are accurate", () => {
  assert.equal(PRICING_TIERS[0].startingPriceNgn, STARTING_PRICE_NGN);
  assert.ok(STARTING_PRICE_NGN > 0);

  const titles = STOREFRONT_EXAMPLES.map((item) => item.title);
  assert.deepEqual(titles, ["Vogue", "La Dolce Vita"]);

  const liveUrls = STOREFRONT_EXAMPLES.map((item) => item.liveUrl);
  assert.deepEqual(liveUrls, [
    "https://vogue-teal.vercel.app/",
    "https://ladolcevita-seven.vercel.app/",
  ]);
});

test("buildPricingJsonLd produces valid Service Offer in NGN and FAQPage graph", () => {
  const schema = buildPricingJsonLd();
  assert.equal(schema["@context"], "https://schema.org");
  assert.equal(schema["@graph"].length, 4);

  const service = schema["@graph"].find(
    (node) => node["@type"] === "Service"
  ) as {
    offers: { price: string; priceCurrency: string; url: string };
  };
  assert.ok(service);
  assert.equal(service.offers.price, String(STARTING_PRICE_NGN));
  assert.equal(service.offers.priceCurrency, "NGN");
  assert.equal(service.offers.url, PRICING_URL);

  const faq = schema["@graph"].find((node) => node["@type"] === "FAQPage") as {
    mainEntity: unknown[];
  };
  assert.ok(faq);
  assert.equal(faq.mainEntity.length, PRICING_FAQS.length);
});
