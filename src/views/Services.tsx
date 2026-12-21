import Link from "next/link";
import { href, tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHeader, Section } from "@/components/Section";
import { CTASection } from "@/components/CTASection";
import { IconTile } from "@/components/IconTile";
import { Todo } from "@/components/Todo";

export const meta = (lang: Lang) =>
  pageMeta(lang, "/services", "Services",
    lang === "th" ? "ที่ปรึกษา พัฒนาระบบ อบรม และ MA" : "Consulting, system development, training and MA");

export default function Services({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const items = [
    {
      title: t("AI และ Data Consulting", "AI and Data Consulting"),
      d: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5 5-2z",
      points: lang === "th" ? ["ศึกษาความต้องการ", "จัดทำแผน", "ช่วยร่างขอบเขตงาน"] : ["Requirements study", "Planning", "Help drafting the scope of work"],
      link: { path: "/government", label: t("ข้อมูลสำหรับร่าง TOR →", "Information for TOR drafting →") },
    },
    {
      title: t("พัฒนาและส่งมอบระบบ AI", "AI system development and delivery"),
      d: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
      link: { path: "/solutions", label: t("ดู Solutions ภาครัฐ →", "View government solutions →") },
    },
    {
      title: t("อบรมและ workshop", "Training and workshops"),
      d: "M3 4h18v12H3zM8 20h8M12 16v4M7 12l3-3 2 2 4-4",
      points: ["AI/GPT workshop", "Dify"],
      link: { path: "/contact?topic=training", label: t("สอบถามเรื่องอบรม →", "Ask about training →") },
    },
    {
      title: t("บำรุงรักษาและสนับสนุน (MA)", "Maintenance and support (MA)"),
      d: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM9 12l2 2 4-4",
    },
  ];

  return (
    <>
      <PageHeader title="Services" intro={t("ที่ปรึกษา พัฒนาระบบ อบรม และ MA", "Consulting, system development, training and MA")} />
      <Section>
        <ul className="grid gap-5 md:grid-cols-2">
          {items.map((i) => (
            <li key={i.title} className="card flex flex-col p-7 sm:p-8">
              <IconTile d={i.d} />
              <h2 className="text-2xl font-bold text-white">{i.title}</h2>
              {i.points ? (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {i.points.map((p) => <li key={p} className="rounded-md border border-line-strong px-3 py-1.5 text-sm font-semibold">{p}</li>)}
                </ul>
              ) : (
                <p className="mt-5 text-sm"><Todo>{t("รายละเอียดบริการ", "Service details")}</Todo></p>
              )}
              {i.link && (
                <Link href={href(lang, i.link.path)} className="mt-auto inline-flex min-h-11 items-end pt-6 font-semibold text-accent hover:underline">
                  {i.link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </Section>
      <CTASection lang={lang} />
    </>
  );
}
