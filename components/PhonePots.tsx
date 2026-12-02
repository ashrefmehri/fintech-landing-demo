"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { formatMoney, type Pot } from "@/lib/pots";

export function PhonePots({ pots }: { pots: Pot[] }) {
  const reducedMotion = useReducedMotion();
  const [introDone, setIntroDone] = useState(false);

  return (
    <div className="mt-[18px] grid grid-cols-3 items-end gap-2.5">
      {pots.map((pot, index) => (
        <div key={pot.id}>
          <div
            className={`h-[18px] text-xs font-bold whitespace-nowrap tabular-nums ${pot.textClass}`}
          >
            +{formatMoney(pot.share)}
          </div>
          <div className="flex h-[150px] flex-col justify-end overflow-hidden rounded-[14px] bg-pot-track">
            <motion.div
              initial={{ height: "0%" }}
              animate={{ height: `${pot.fillRatio * 100}%` }}
              transition={{
                duration: reducedMotion ? 0 : 1,
                ease: "easeOut",
                delay: reducedMotion || introDone ? 0 : index * 0.15,
              }}
              onAnimationComplete={() => {
                if (index === pots.length - 1) setIntroDone(true);
              }}
              className={`rounded-t-[14px] ${pot.fillClass}`}
            />
          </div>
          <div className="mt-2 text-xs text-slate">{pot.name}</div>
          <div className="text-[15px] font-bold whitespace-nowrap tabular-nums">
            {formatMoney(pot.balance)}
          </div>
        </div>
      ))}
    </div>
  );
}
