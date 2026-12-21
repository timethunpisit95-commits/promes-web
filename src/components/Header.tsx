import Link from "next/link";
import { href, nav, type Lang } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { DesktopNav, MobileNav } from "./NavLinks";

export function Header({ lang }: { lang: Lang }) {
  const items = nav.map((n) => ({ href: href(lang, n.path), label: n[lang] }));
  const label = lang === "th" ? "เมนูหลัก" : "Main menu";
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        {/* [TODO: โลโก้แบรนด์] */}
        <Link href={href(lang, "/")} className="text-xl font-bold text-white">Promes</Link>
        <DesktopNav items={items} label={label} />
        <div className="flex items-center gap-2">
          <LanguageSwitcher lang={lang} />
          <MobileNav items={items} label={label} button={lang === "th" ? "เมนู" : "Menu"} />
        </div>
      </div>
    </header>
  );
}
