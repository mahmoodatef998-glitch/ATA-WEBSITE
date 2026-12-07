/** Placeholder mark + wordmark. Swap for the owner's SVG logo (see OWNER_PENDING "logo"). */
export function Logo({ tagline }: { tagline: string }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 64 64" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="60" height="60" rx="14" fill="#0B2545" />
        <circle cx="32" cy="32" r="19" fill="none" stroke="#3B8FE0" strokeWidth="3" strokeDasharray="6 4" />
        <path d="M35 12 21 35h10l-3 17 15-24H33l2-16z" fill="#F5C518" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-xl font-extrabold tracking-tight text-heading" dir="ltr">ATA</span>
        <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">{tagline}</span>
      </span>
    </span>
  );
}
