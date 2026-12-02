import { formatMoney } from "@/lib/pots";
import { SlideUp } from "./SlideUp";

const TAX_BILL = 5980;
const TAX_POT = 6012;

const CELL = "p-[22px_20px] backdrop-blur-[20px] min-[760px]:p-8";
const LABEL = "text-[15px] leading-5 text-gold-ink";
const NUMBER =
  "mt-2 text-[30px] leading-9 font-extrabold tracking-[-0.03em] whitespace-nowrap tabular-nums min-[760px]:text-[40px] min-[760px]:leading-[48px]";

export function TaxDay() {
  return (
    <section id="taxday" className="relative overflow-hidden bg-gold">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[120px] -right-[60px] hidden size-[460px] rounded-full bg-white/35 blur-[90px] min-[760px]:block"
      />
      <div className="relative page-container flex flex-wrap items-center gap-12 py-[72px] min-[760px]:py-28">
        <div className="min-w-0 flex-[1_1_420px]">
          <p className="text-lg leading-tight font-bold">April 30. Tax day.</p>
          <h2 className="mt-4 text-[clamp(40px,5vw,68px)] leading-none font-extrabold tracking-[-0.045em]">
            The day freelancers dread. Not you.
          </h2>
        </div>
        <div className="grid min-w-0 flex-[1_1_420px] grid-cols-2 overflow-hidden rounded-3xl border border-white/60 shadow-[0_30px_60px_-30px_rgba(20,33,43,0.5)]">
          <div className={`border-r border-white/50 bg-white/35 ${CELL}`}>
            <p className={LABEL}>Your tax bill</p>
            <p className={NUMBER}>{formatMoney(TAX_BILL)}</p>
          </div>
          <SlideUp className={`bg-white/60 ${CELL}`}>
            <p className={LABEL}>In your tax pot</p>
            <p className={`text-spruce-700 ${NUMBER}`}>
              {formatMoney(TAX_POT)}
            </p>
          </SlideUp>
          <p className="col-span-full bg-ink px-5 py-[22px] text-[17px] leading-6 text-fog min-[760px]:px-8">
            Paid in one tap.{" "}
            <span className="whitespace-nowrap tabular-nums">
              {formatMoney(TAX_POT - TAX_BILL)}
            </span>{" "}
            left over goes back to savings.
          </p>
        </div>
      </div>
    </section>
  );
}
