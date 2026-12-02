"use client";

import { motion, useReducedMotion } from "motion/react";
import { formatMoney } from "@/lib/pots";
import { LogoBars } from "./LogoBars";
import { usePayment } from "./PaymentProvider";

export function PhoneNotification() {
  const { amount } = usePayment();
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : { duration: 0.5, delay: 0.9, ease: "easeOut" }
      }
      className="absolute inset-x-2.5 top-[50px] z-[2] flex items-center gap-3 rounded-[22px] bg-[rgba(244,246,248,0.82)] px-3.5 py-3 shadow-[0_10px_30px_-10px_rgba(20,33,43,0.35)] backdrop-blur-lg"
    >
      <div className="flex size-[38px] flex-none items-center justify-center rounded-[10px] bg-spruce-900">
        <LogoBars size={22} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex justify-between text-[13px] font-bold">
          <span>Kova</span>
          <span className="font-normal text-slate">now</span>
        </div>
        <div className="text-sm leading-[1.35]">
          Studio Lumen paid you{" "}
          <span className="whitespace-nowrap">
            <span className="tabular-nums">{formatMoney(amount)}</span>.
          </span>{" "}
          Sorted into 3 pots.
        </div>
      </div>
    </motion.div>
  );
}
