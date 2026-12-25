type LogoProps = {
  compact?: boolean;
  locale?: "en" | "zh" | "es";
};

export function Logo({ compact = false, locale = "en" }: LogoProps) {
  return (
    <span className="flex items-center gap-2 min-w-0 sm:gap-3">
      <svg
        viewBox="0 0 48 48"
        className="h-8 w-8 shrink-0 sm:h-10 sm:w-10"
        aria-hidden="true"
      >
        <rect width="48" height="48" rx="6" fill="#0F1F33" />
        <path
          d="M10 14h28v4.2H27.4V36h-6.8V18.2H10V14Z"
          fill="#E06D1F"
        />
        <path d="M10 38.5h28" stroke="#D96B27" strokeWidth="1.4" />
      </svg>
      <span className="min-w-0 leading-tight">
        <span className="block whitespace-nowrap font-serif text-[13px] tracking-[0.12em] text-navy uppercase sm:text-[15px] sm:tracking-[0.14em]">
          TEZ Law Firm
        </span>
        {!compact && (
          <span className="hidden truncate text-[11px] tracking-wide text-muted xl:block">
            {locale === "zh"
              ? "章诚律师事务所 · Pomona 办公室"
              : locale === "es"
                ? "章诚律师事务所 · Oficina de Pomona"
                : "章诚律师事务所 · Pomona Office"}
          </span>
        )}
      </span>
    </span>
  );
}
