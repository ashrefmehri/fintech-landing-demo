export function SectionTitle({
  className,
  children,
}: {
  className: string;
  children: string;
}) {
  return (
    <h2
      className={`text-[40px] leading-[1.02] font-extrabold tracking-[-0.04em] min-[760px]:text-[clamp(36px,4.4vw,56px)] ${className}`}
    >
      {children}
    </h2>
  );
}
