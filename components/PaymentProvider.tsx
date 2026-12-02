"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { DEFAULT_AMOUNT } from "@/lib/pots";

type Payment = { amount: number; setAmount: (amount: number) => void };

const PaymentContext = createContext<Payment | null>(null);

export function PaymentProvider({ children }: { children: ReactNode }) {
  const [amount, setAmount] = useState(DEFAULT_AMOUNT);
  return (
    <PaymentContext value={{ amount, setAmount }}>{children}</PaymentContext>
  );
}

export function usePayment() {
  const payment = useContext(PaymentContext);
  if (!payment) throw new Error("usePayment needs a PaymentProvider");
  return payment;
}
