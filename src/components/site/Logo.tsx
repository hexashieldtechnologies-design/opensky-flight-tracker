export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <img src="/favicon.svg" alt="" width={32} height={32} className="size-8 rounded-[10px]" />
      <span className="font-display text-lg font-semibold tracking-tight">Windows Sky</span>
    </span>
  );
}
