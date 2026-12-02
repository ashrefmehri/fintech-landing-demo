const SIZES = {
  compact:
    "flex min-h-11 items-center px-4 text-[15px] min-[760px]:px-5 min-[760px]:text-base",
  large: "px-[30px] py-[18px] text-lg leading-tight",
};

export function CtaLink({ size = "large" }: { size?: keyof typeof SIZES }) {
  return (
    <a
      href="#open"
      className={`rounded-xl bg-gold font-bold text-ink ${SIZES[size]}`}
    >
      Open a free account
    </a>
  );
}
