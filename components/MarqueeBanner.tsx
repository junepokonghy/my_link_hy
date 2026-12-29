interface MarqueeBannerProps {
  items: string[];
}

export function MarqueeBanner({ items }: MarqueeBannerProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="brutal-marquee brutal-card-sm overflow-hidden bg-[var(--accent-yellow)] py-2.5 text-[#0d0d0d]"
    >
      <div className="brutal-marquee-track font-mono text-xs font-bold tracking-wider uppercase sm:text-sm">
        {repeated.map((item, idx) => (
          <span key={`${item}-${idx}`} className="mx-4 inline-flex items-center gap-4">
            <span>{item}</span>
            <span className="inline-block h-2 w-2 rounded-full border border-[#0d0d0d] bg-[#0d0d0d]" />
          </span>
        ))}
      </div>
    </div>
  );
}
