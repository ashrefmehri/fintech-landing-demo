import { SectionTitle } from "./SectionTitle";

const QUESTIONS = [
  {
    question: "Can I change the percentages?",
    answer:
      "Yes. Set your own split for tax and savings, change it any time, or pause it for a single payment.",
  },
  {
    question: "Can I move money out of a pot?",
    answer:
      "Any time, in one tap. Pots are there to help you plan, not to lock your money away.",
  },
  {
    question: "What does it cost?",
    answer:
      "The account has no monthly fee. You get an IBAN, a debit card and unlimited pots.",
  },
  {
    question: "How long does it take to open an account?",
    answer: "About 5 minutes. You need a phone and an ID document.",
  },
];

export function Faq() {
  return (
    <section id="faq">
      <div className="page-container flex flex-wrap gap-16 py-[72px] min-[760px]:pt-0 min-[760px]:pb-28">
        <SectionTitle className="max-w-[10ch] flex-[1_1_320px]">
          Questions, answered.
        </SectionTitle>
        <div className="min-w-0 flex-[1_1_520px]">
          {QUESTIONS.map(({ question, answer }, index) => (
            <details
              key={question}
              open={index === 0}
              className="group border-b border-line-strong"
            >
              <summary className="flex min-h-[92px] cursor-pointer list-none justify-between gap-4 py-6 text-xl leading-tight font-bold [&::-webkit-details-marker]:hidden">
                {question}
                <span
                  aria-hidden="true"
                  className="text-[26px] leading-none font-normal"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="mb-6 max-w-[36em] text-[17px] leading-[1.55] text-slate">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
