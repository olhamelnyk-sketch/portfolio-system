/**
 * Статус «open to work»: пігулка з рамкою `text` і зеленою крапкою 10px,
 * що пульсує. Крапка — фіксований статусний колір, не залежить від теми.
 */
export function StatusBadge({
  children = "open to work",
  className,
}: {
  children?: string;
  className?: string;
}) {
  const classes = [
    "inline-flex items-center gap-4 rounded-control border border-status-border",
    "px-12 py-[6px] font-body text-[16px] font-normal leading-[19px] text-text-body",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes}>
      <span className="relative inline-flex size-[10px]" aria-hidden="true">
        <span className="status-dot-ring absolute inset-0 rounded-full bg-status-ring" />
        <span className="relative size-full rounded-full bg-status-dot" />
      </span>
      {children}
    </span>
  );
}
