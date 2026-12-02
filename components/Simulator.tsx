"use client";

import { useState } from "react";
import { DEFAULT_AMOUNT, formatMoney } from "@/lib/pots";
import { usePayment } from "./PaymentProvider";

const PRESETS = [1200, DEFAULT_AMOUNT, 5000];

const MAX_AMOUNT = 99999;

export function Simulator() {
  const { amount, setAmount } = usePayment();
  const [draft, setDraft] = useState(String(amount));

  function handleChange(value: string) {
    const parsed = Number(value) || 0;
    const next = Math.min(MAX_AMOUNT, Math.max(0, parsed));
    setDraft(next === parsed && !/^0\d/.test(value) ? value : String(next));
    setAmount(next);
  }

  return (
    <div className="on-dark min-w-0 rounded-[20px] bg-ink px-7 py-[26px] text-fog min-[900px]:flex-[0_1_396px]">
      <label htmlFor="amount" className="block text-sm text-ink-muted">
        A client pays you
      </label>
      <div className="mt-1.5 flex items-baseline gap-1.5 border-b-2 border-ink-line pb-1.5">
        <span className="text-[30px] leading-tight font-bold text-ink-muted">
          €
        </span>
        <input
          id="amount"
          type="number"
          inputMode="decimal"
          min="0"
          max={MAX_AMOUNT}
          step="100"
          value={draft}
          onChange={(event) => handleChange(event.target.value)}
          className="w-full min-w-0 bg-transparent text-[40px] leading-tight font-extrabold tracking-[-0.03em] tabular-nums"
        />
      </div>
      <div className="mt-3.5 flex flex-wrap gap-2">
        {PRESETS.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => handleChange(String(preset))}
            className="min-h-11 cursor-pointer rounded-full border border-ink-line px-3.5 text-sm font-semibold whitespace-nowrap tabular-nums"
          >
            {formatMoney(preset)}
          </button>
        ))}
      </div>
      <p className="mt-3.5 text-[13px] text-ink-muted">
        Try another amount. The pots update instantly.
      </p>
    </div>
  );
}
