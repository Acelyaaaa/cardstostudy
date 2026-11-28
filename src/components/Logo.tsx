export default function Logo() {
  return (
    <span className="flex items-center gap-2">
      <span className="grid place-items-center w-7 h-7 rounded-full bg-coral">
        <span className="w-2.5 h-2.5 rounded-full bg-cream" />
      </span>
      <span className="font-medium text-[15px] tracking-tight text-ink">Cards to Study</span>
    </span>
  );
}