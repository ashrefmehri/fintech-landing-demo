export const DEFAULT_AMOUNT = 2400;

const POTS = [
  {
    id: "tax",
    name: "Tax",
    rate: 0.23,
    start: 3900,
    goal: 7000,
    fillClass: "bg-pot-tax",
    textClass: "text-pot-tax-ink",
  },
  {
    id: "savings",
    name: "Savings",
    rate: 0.15,
    start: 2100,
    goal: 5000,
    fillClass: "bg-spruce-700",
    textClass: "text-spruce-700",
  },
  {
    id: "spending",
    name: "Spending",
    rate: null,
    start: 640,
    goal: 5000,
    fillClass: "bg-pot-spend",
    textClass: "text-pot-spend-ink",
  },
] as const;

export function getPots(amount: number) {
  const total = Math.round(amount);
  const tax = Math.round(amount * POTS[0].rate);
  const savings = Math.round(amount * POTS[1].rate);
  const shares = { tax, savings, spending: total - tax - savings };

  return POTS.map((pot) => {
    const share = shares[pot.id];
    const balance = pot.start + share;
    const note =
      pot.rate === null
        ? "Whatever is left"
        : `${Math.round(pot.rate * 100)}% of every payment`;
    return {
      ...pot,
      note,
      share,
      balance,
      fillRatio: Math.min(1, balance / pot.goal),
    };
  });
}

export type Pot = ReturnType<typeof getPots>[number];

export function formatMoney(value: number) {
  const digits = String(Math.round(value));
  return `€${digits.replace(/\B(?=(\d{3})+$)/g, "\u00a0")}`;
}
