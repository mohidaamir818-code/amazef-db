import { site } from "@/config/site";

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2">
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="brand-mark" x1="4" y1="2" x2="28" y2="30">
            <stop offset="0" stopColor="var(--accent-start)" />
            <stop offset="1" stopColor="var(--accent-end)" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="9" fill="url(#brand-mark)" />
        <ellipse cx="16" cy="10" rx="8" ry="3" fill="var(--text)" />
        <path
          d="M8 10v8c0 1.7 3.6 3 8 3s8-1.3 8-3V10"
          fill="none"
          stroke="var(--text)"
          strokeWidth="1.7"
        />
        <path
          d="M8 15.5v5.5c0 1.7 3.6 3 8 3s8-1.3 8-3v-5.5"
          fill="none"
          stroke="var(--text)"
          strokeWidth="1.7"
        />
      </svg>
      <span className="text-base font-semibold tracking-tight text-text">{site.name}</span>
    </span>
  );
}
