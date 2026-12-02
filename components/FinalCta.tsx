import { CtaLink } from "./CtaLink";

export function FinalCta() {
  return (
    <section id="open" className="on-dark bg-spruce-900 text-mist">
      <div className="page-container flex flex-wrap items-end justify-between gap-10 py-[72px] min-[760px]:py-28">
        <h2 className="max-w-[11ch] min-w-0 flex-[1_1_520px] text-[clamp(44px,6vw,88px)] leading-[0.95] font-extrabold tracking-[-0.05em]">
          Your next payment, already sorted.
        </h2>
        <div className="flex flex-col items-start gap-3.5">
          <CtaLink />
          <p className="text-[15px] text-mist-muted">
            5 minutes to set up. No monthly fee.
          </p>
        </div>
      </div>
    </section>
  );
}
