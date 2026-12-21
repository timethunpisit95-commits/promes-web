import Link from "next/link";
import { href, nav, tr, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { Todo } from "./Todo";
import { CookieSettingsButton } from "./CookieBanner";

export function Footer({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const more = [
    { path: "/government", label: t("สำหรับหน่วยงานรัฐ", "For government agencies") },
    { path: "/careers", label: t("ร่วมงานกับเรา", "Careers") },
    { path: "/privacy-policy", label: t("นโยบายความเป็นส่วนตัว", "Privacy policy") },
    { path: "/cookie-policy", label: t("นโยบายคุกกี้", "Cookie policy") },
  ];
  return (
    <footer className="border-t border-line bg-surface text-muted">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xl font-bold text-white">Promes</p>
          <p className="mt-3 text-sm">
            {t("AI Solution สำหรับหน่วยงานภาครัฐไทย และตัวแทน Dify แต่เพียงผู้เดียวในประเทศไทย",
               "AI solutions for Thai government agencies and the exclusive Dify representative in Thailand")}
          </p>
        </div>
        <nav aria-label={t("เมนูท้ายเว็บ", "Footer menu")}>
          <ul className="space-y-2">
            {nav.map((n) => (
              <li key={n.path}><Link href={href(lang, n.path)} className="hover:text-white">{n[lang]}</Link></li>
            ))}
          </ul>
        </nav>
        <ul className="space-y-2">
          {more.map((m) => (
            <li key={m.path}><Link href={href(lang, m.path)} className="hover:text-white">{m.label}</Link></li>
          ))}
          <li><CookieSettingsButton lang={lang} className="cursor-pointer text-left hover:text-white" /></li>
          <li>
            <a href={site.tree3Url} className="hover:text-white" rel="noopener">Tree(3) Intelligence ↗</a>
          </li>
        </ul>
        <address className="space-y-2 text-sm not-italic">
          <p><Todo>{t("ที่อยู่", "Address")}</Todo></p>
          <p><Todo>{t("โทรศัพท์", "Phone")}</Todo></p>
          <p><Todo>{t("อีเมล", "Email")}</Todo></p>
          <p><Todo>Facebook</Todo> <Todo>LinkedIn</Todo></p>
        </address>
      </div>
      <p className="container-x border-t border-white/10 py-6 text-sm">© {new Date().getFullYear()} Promes</p>
    </footer>
  );
}
