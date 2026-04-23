import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={cn("h-10 w-10 text-ink", className)}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill="currentColor" fillRule="evenodd" clipRule="evenodd">
        <rect x="12" y="19" width="10" height="28" rx="5" opacity="0.96" />
        <rect x="27" y="11" width="10" height="36" rx="5" />
        <rect x="42" y="23" width="10" height="24" rx="5" opacity="0.86" />
        <rect x="12" y="42" width="40" height="10" rx="5" opacity="0.94" />
      </g>
    </svg>
  );
}

export function LogoMarkAlt({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={cn("h-10 w-10 text-ink", className)}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill="currentColor" fillRule="evenodd" clipRule="evenodd">
        <rect x="13" y="16" width="11" height="33" rx="5.5" opacity="0.9" />
        <rect x="27" y="10" width="11" height="39" rx="5.5" />
        <rect x="41" y="20" width="11" height="29" rx="5.5" opacity="0.82" />
        <rect x="13" y="44" width="39" height="8" rx="4" opacity="0.92" />
      </g>
    </svg>
  );
}

export function LogoLockup({ className }: { className?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="h-[1.9rem] w-[1.9rem] shrink-0" />
      <p className="font-body text-[1.32rem] font-light tracking-[-0.06em] text-ink">Liquira</p>
    </div>
  );
}
