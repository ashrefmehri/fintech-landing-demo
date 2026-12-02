"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { formatMoney, getPots } from "@/lib/pots";
import { usePayment } from "./PaymentProvider";

const LINE_DURATION = 0.5;

export function PotFlow() {
  const { amount } = usePayment();
  const listRef = useRef<HTMLUListElement>(null);
  const inView = useInView(listRef, { once: true, amount: 0.3 });
  const reducedMotion = useReducedMotion();
  const shown = inView || reducedMotion;

  return (
    <>
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={shown ? { scaleX: 1 } : undefined}
        transition={{
          duration: reducedMotion ? 0 : LINE_DURATION,
          ease: "easeOut",
        }}
        className="hidden h-0.5 min-w-10 flex-[1_1_80px] origin-left bg-ink min-[900px]:block"
      />
      <ul
        ref={listRef}
        className="mt-4 flex min-w-0 flex-col gap-3 min-[900px]:mt-0 min-[900px]:flex-[1_1_450px] min-[900px]:border-l-2 min-[900px]:border-ink min-[900px]:pl-7"
      >
        {getPots(amount).map((pot, index) => (
          <motion.li
            key={pot.id}
            initial={{ opacity: 0, x: -120, scale: 0.92 }}
            animate={shown ? { opacity: 1, x: 0, scale: 1 } : undefined}
            transition={
              reducedMotion
                ? { duration: 0 }
                : {
                    duration: 0.6,
                    delay: LINE_DURATION + index * 0.15,
                    ease: "easeOut",
                  }
            }
            className="flex items-center gap-4 rounded-[18px] border border-line bg-white px-[22px] py-[18px] leading-tight"
          >
            <span
              className={`h-10 w-3.5 flex-none rounded-[5px] ${pot.fillClass}`}
            />
            <div className="min-w-0 flex-1">
              <h3 className="text-[19px] font-bold">{pot.name} pot</h3>
              <p className="text-[15px] text-slate">{pot.note}</p>
            </div>
            <div className="text-2xl font-extrabold tracking-[-0.02em] whitespace-nowrap tabular-nums">
              {formatMoney(pot.share)}
            </div>
          </motion.li>
        ))}
      </ul>
    </>
  );
}
