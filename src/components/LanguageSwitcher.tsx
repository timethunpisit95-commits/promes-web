"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/i18n";

export function LanguageSwitcher({ lang }: { lang: Lang }) {
  const path = usePathname() || "/";
  const thPath = path === "/en" ? "/" : path.startsWith("/en/") ? path.slice(3) : path;
  const target = lang === "th" ? (thPath === "/" ? "/en" : `/en${thPath}`) : thPath;
  return (
    <Link
      href={target}
      hrefLang={lang === "th" ? "en" : "th"}
      lang={lang === "th" ? "en" : "th"}
      className="inline-flex min-h-11 items-center rounded-md border border-line-strong px-3 text-sm font-semibold hover:border-accent"
    >
      {lang === "th" ? "EN" : "ไทย"}
    </Link>
  );
}
