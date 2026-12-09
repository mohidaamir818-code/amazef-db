// The product name lives only in this file. Components read site.name.

export const site = {
  name: "DataBaseX",
  description:
    "A PostgreSQL platform with a generated REST API, authentication, storage, a SQL console, and backups. Early access opens in stages.",
} as const;

export const nav = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#roadmap", label: "Roadmap" },
  { href: "/#faq", label: "FAQ" },
] as const;
