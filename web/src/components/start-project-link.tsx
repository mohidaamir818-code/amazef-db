import Link from "next/link";

const className =
  "inline-flex items-center justify-center rounded-full bg-gradient-to-r from-accent-start to-accent-end px-4 py-2.5 text-sm font-semibold text-text";

export function StartProjectLink({ className: extra = "" }: { className?: string }) {
  return (
    <Link href="/sign-up" className={`${className} ${extra}`.trim()}>
      Start project
    </Link>
  );
}
