export function LogoBars({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" aria-hidden="true">
      <rect x="2" y="16" width="7" height="12" rx="2" className="fill-gold" />
      <rect
        x="11.5"
        y="10"
        width="7"
        height="18"
        rx="2"
        className="fill-teal"
      />
      <rect x="21" y="4" width="7" height="24" rx="2" className="fill-mist" />
    </svg>
  );
}
