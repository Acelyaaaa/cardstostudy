export default function Logo() {
  return (
    <span className="flex items-center gap-2">
      <svg
        viewBox="0 0 64 64"
        className="w-7 h-7 shrink-0"
        aria-hidden="true"
      >
        <rect x="16" y="10" width="34" height="44" rx="8" fill="#cdbdf2" fillOpacity="0.45" transform="rotate(20 33 32)" />
        <rect x="12" y="12" width="34" height="44" rx="8" fill="#cdbdf2" transform="rotate(10 29 34)" />
        <rect x="8" y="14" width="34" height="44" rx="8" fill="#2b2926" />
        <path d="M17 36l6 6 11-13" stroke="#fdfcf8" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-medium text-[15px] tracking-tight text-ink">Cards to study</span>
    </span>
  );
}