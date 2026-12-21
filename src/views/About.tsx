import { tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { PageHeader, Section } from "@/components/Section";
import { GroupWeb } from "@/components/GroupWeb";
import { Todo } from "@/components/Todo";

export const meta = (lang: Lang) =>
  pageMeta(lang, "/about", lang === "th" ? "เกี่ยวกับเรา" : "About us",
    lang === "th" ? "ประวัติ ผู้บริหาร มาตรฐาน และโครงสร้างกลุ่มบริษัท Promes" : "History, leadership, standards and group structure of Promes");

export default function About({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <>
      <PageHeader title={t("เกี่ยวกับเรา", "About us")} />

      <Section>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">{t("ประวัติและพันธกิจ", "History and mission")}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="card p-6">
              <h3 className="font-semibold text-accent">{t("ประวัติ", "History")}</h3>
              <p className="mt-3"><Todo>{t("ประวัติบริษัท", "Company history")}</Todo></p>
            </div>
            <div className="card p-6">
              <h3 className="font-semibold text-accent">{t("พันธกิจ", "Mission")}</h3>
              <p className="mt-3"><Todo>{t("พันธกิจ", "Mission")}</Todo></p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="soft" title={t("ผู้บริหาร", "Leadership")}>
        <ul className="grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <li key={n} className="card overflow-hidden">
              <div className="grid-bg grid aspect-[4/3] place-items-center border-b border-line bg-bg p-4 text-center text-sm">
                <Todo>{t("ภาพผู้บริหาร", "Photo")}</Todo>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-white"><Todo>{t("ชื่อ-นามสกุล", "Name")}</Todo></h3>
                <p className="mt-2 text-sm"><Todo>{t("ตำแหน่ง", "Position")}</Todo></p>
                <p className="mt-4 text-sm"><Todo>{t("ประวัติย่อ", "Short bio")}</Todo></p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t("มาตรฐาน ISO", "ISO standards")}>
        <ul className="grid gap-4 sm:grid-cols-2">
          {site.iso.map((s) => (
            <li key={s} className="card flex items-center gap-5 p-6">
              <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full border-2 border-accent text-sm font-bold text-accent">ISO</span>
              <span className="text-xl font-bold text-white">{s}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="soft" title={t("โครงสร้างกลุ่มบริษัท", "Group structure")}>
        <GroupWeb lang={lang} />
        <p className="mt-6 text-center"><a href={site.tree3Url} rel="noopener" className="inline-flex min-h-11 items-center font-semibold text-accent hover:underline">tree3.asia ↗</a></p>
      </Section>

      <Section title={t("พันธมิตรเทคโนโลยี", "Technology partners")}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li className="card grid min-h-28 place-items-center p-6 text-2xl font-bold text-white">Dify</li>
          <li className="grid min-h-28 place-items-center rounded-2xl border border-dashed border-line-strong p-6 text-center text-sm">
            <Todo>{t("พันธมิตรเทคโนโลยีอื่น", "Other technology partners")}</Todo>
          </li>
        </ul>
      </Section>

      <Section tone="soft" title={t("ที่ตั้งสำนักงาน", "Office location")}>
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <address className="card p-6 not-italic">
            <h3 className="font-semibold text-accent">{t("ที่อยู่", "Address")}</h3>
            <p className="mt-3"><Todo>{t("ที่อยู่", "Address")}</Todo></p>
          </address>
          <div className="grid-bg grid aspect-[16/9] place-items-center rounded-2xl border border-dashed border-line-strong bg-card p-6">
            <Todo>{t("แผนที่", "Map")}</Todo>
          </div>
        </div>
      </Section>
    </>
  );
}
