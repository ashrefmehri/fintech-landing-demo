import { CtaLink } from "./CtaLink";
import { PhoneMockup } from "./PhoneMockup";
import { StrokeIcon } from "./StrokeIcon";

const BENEFITS = ["No monthly fee", "Open in 5 minutes", "Licensed EU bank"];

export function Hero() {
  return (
    <section className="on-dark relative overflow-hidden bg-spruce-900 pt-(--header-height) text-mist">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[180px] right-[12%] hidden size-[420px] rounded-full bg-gold/28 blur-[90px] min-[760px]:block"
      />
      <div className="relative page-container grid grid-cols-1 items-center gap-4 pt-6 min-[760px]:gap-12 min-[760px]:pt-12 min-[900px]:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="pb-10 min-[760px]:pb-[72px]">
          <h1 className="max-w-[11ch] text-[clamp(48px,6.2vw,84px)] leading-[0.98] font-extrabold tracking-[-0.045em]">
            {"Get paid. It's already sorted."}
          </h1>
          <p className="mt-7 max-w-[30em] text-xl leading-normal text-mist-muted">
            Kova is the bank account for freelancers. It splits every payment
            into tax, savings and spending the second it lands.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <CtaLink />
            <a
              href="#how"
              className="rounded-sm py-[18px] pr-2 text-[17px] leading-tight font-semibold underline decoration-mist/40 underline-offset-[5px] min-[480px]:pl-2"
            >
              See how it works
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-[15px] text-mist-muted">
            {BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2">
                <StrokeIcon
                  path="M5 12l5 5 9-10"
                  strokeWidth={2.4}
                  className="text-teal"
                />
                {benefit}
              </li>
            ))}
          </ul>
        </div>
        <PhoneMockup />
      </div>
    </section>
  );
}
