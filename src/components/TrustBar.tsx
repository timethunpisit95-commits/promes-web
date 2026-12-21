import { site } from "@/lib/site";
import { tr, type Lang } from "@/lib/i18n";
import { Todo } from "./Todo";

export function TrustBar({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <section aria-label={t("มาตรฐานและความน่าเชื่อถือ", "Standards and credentials")} className="border-b border-line bg-surface">
      <ul className="container-x flex flex-wrap items-center gap-x-6 gap-y-3 py-5 text-sm font-semibold text-muted">
        {site.iso.map((s) => (
          <li key={s} className="rounded-md border border-line px-3 py-1.5 text-ink">{s}</li>
        ))}
        <li><Todo>{t("ตราตัวแทน Dify", "Dify partner badge")}</Todo></li>
        <li><Todo>{t("โลโก้หน่วยงานลูกค้าที่ได้รับอนุญาตให้เผยแพร่", "Client logos approved for publication")}</Todo></li>
      </ul>
    </section>
  );
}
