"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { formatMoney, getPots } from "@/lib/pots";
import { usePayment } from "./PaymentProvider";
import { PhoneNotification } from "./PhoneNotification";
import { PhonePots } from "./PhonePots";

export function PhoneMockup() {
  const { amount } = usePayment();
  const pots = getPots(amount);
  const totalBalance = pots.reduce((sum, pot) => sum + pot.balance, 0);

  const reducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -90]);

  return (
    <div
      ref={wrapperRef}
      className="relative -mb-[140px] w-[320px] max-w-full self-end justify-self-center"
    >
      <motion.div
        style={{ y }}
        role="group"
        aria-label="Kova app preview"
        className="relative"
      >
        <span className="absolute top-[140px] -left-1 h-8 w-1 rounded-l-[3px] bg-phone-button" />
        <span className="absolute top-[186px] -left-1 h-14 w-1 rounded-l-[3px] bg-phone-button" />
        <span className="absolute top-[170px] -right-1 h-[78px] w-1 rounded-r-[3px] bg-phone-button" />
        <div className="rounded-[54px] bg-phone p-[11px] shadow-[0_0_0_2px_#2A3038,0_50px_90px_-30px_rgba(0,0,0,0.7)]">
          <div className="relative overflow-hidden rounded-[44px] bg-white px-5 pt-[58px] pb-[150px] leading-[1.25] text-ink">
            <div className="absolute top-[11px] left-1/2 z-[3] h-[30px] w-[100px] -translate-x-1/2 rounded-[20px] bg-phone" />
            <PhoneNotification />
            <div className="mt-[84px] flex items-center justify-between">
              <div>
                <div className="text-[13px] text-slate">Good morning</div>
                <div className="text-[17px] font-bold">Mia Kowalski</div>
              </div>
              <div
                aria-hidden="true"
                className="flex size-[38px] items-center justify-center rounded-full bg-spruce-900 text-sm font-bold text-mist"
              >
                MK
              </div>
            </div>
            <div className="mt-5 text-[13px] text-slate">Total balance</div>
            <div className="text-[34px] font-extrabold tracking-[-0.03em] whitespace-nowrap tabular-nums">
              {formatMoney(totalBalance)}
            </div>
            <PhonePots pots={pots} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
