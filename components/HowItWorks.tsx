import { PotFlow } from "./PotFlow";
import { SectionTitle } from "./SectionTitle";
import { Simulator } from "./Simulator";

export function HowItWorks() {
  return (
    <section id="how" className="overflow-hidden">
      <div className="page-container py-[72px] min-[760px]:py-28">
        <SectionTitle className="max-w-[16ch]">
          One payment in. Three pots out.
        </SectionTitle>
        <div className="mt-16 flex flex-col min-[900px]:flex-row min-[900px]:items-center">
          <Simulator />
          <PotFlow />
        </div>
        <p className="mt-7 max-w-[36em] text-[17px] leading-normal text-slate">
          You set the percentages once. Kova applies them to every payment from
          every client, including Stripe, PayPal and Upwork payouts.
        </p>
      </div>
    </section>
  );
}
