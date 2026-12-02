import { StrokeIcon } from "./StrokeIcon";

const BRANDS = ["Stripe", "PayPal", "Upwork", "Wise"];

export function ProofStrip() {
  return (
    <section aria-label="Works with" className="border-b border-line bg-fog">
      <div className="page-container flex flex-wrap items-center gap-x-7 gap-y-3 py-8 min-[760px]:gap-x-12 min-[760px]:gap-y-5">
        <p className="basis-full text-[15px] text-slate min-[760px]:basis-auto">
          Get paid from anywhere you work
        </p>
        <ul className="contents">
          {BRANDS.map((brand) => (
            <li
              key={brand}
              className="text-lg leading-tight font-extrabold tracking-[-0.02em] whitespace-nowrap text-slate min-[760px]:text-[22px]"
            >
              {brand}
            </li>
          ))}
          <li className="flex items-center gap-2 text-base leading-tight font-semibold whitespace-nowrap text-slate">
            <StrokeIcon path="M3 9l9-6 9 6H3zM5 9v9M10 9v9M14 9v9M19 9v9M3 21h18" />
            SEPA transfers
          </li>
        </ul>
      </div>
    </section>
  );
}
