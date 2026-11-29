const FAQS = [
  {
    question: "Who is Joshua Adesina?",
    answer:
      "Joshua Adesina is a civil engineering student at Olabisi Onabanjo University in Nigeria, and a freelance web developer based in Lagos. He works in AI, JavaScript, TypeScript and Go, and is new to web3.",
  },
  {
    question: "What freelance services does Joshua Adesina offer?",
    answer:
      "Freelance website redesign, web applications in JavaScript, TypeScript and Next.js, AI integrations, plus presentation floor plans and 3D extension visuals.",
  },
  {
    question: "Where can I see his work?",
    answer:
      "Selected work includes PayslipNG (https://payslipng.github.io) and Paytruth, a Solana USDC escrow (source: https://github.com/agaboo1981/paytruth, demo: https://agaboo1981.github.io/paytruth). He also collaborated on HimAI, where he worked on the backend and AI logic; that service is no longer running. His portfolio is at https://www.agaboo.me/ and his GitHub is https://github.com/agaboo1981.",
  },
  {
    question: "How can I contact Joshua Adesina?",
    answer:
      "Email giganticjosha@gmail.com or use the contact section on https://www.agaboo.me/. He is based in Lagos, Nigeria, and is available for projects.",
  },
] as const;

/**
 * FAQ — a short, factual question list in the existing typography.
 * Kept as a server component so the answers are in the first HTML response.
 */
export default function Faq() {
  return (
    <section
      id="faq"
      className="page-shell mx-auto max-w-[1440px] pb-20 pt-12 lg:pb-28 lg:pt-20"
    >
      <h2 className="font-display text-[28px] font-bold tracking-[-0.02em] text-ink">
        FAQ
      </h2>
      <dl className="mt-10 max-w-[42rem] space-y-8">
        {FAQS.map((item) => (
          <div key={item.question}>
            <dt className="text-[16px] font-medium text-ink">{item.question}</dt>
            <dd className="mt-2 text-[16px] leading-[1.55] text-text">
              {item.answer}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
