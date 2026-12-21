import Link from "next/link";
import { href, tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/Section";
import { IconTile } from "@/components/IconTile";
import { Todo } from "@/components/Todo";

export const meta = (lang: Lang) =>
  pageMeta(lang, "/government", lang === "th" ? "สำหรับหน่วยงานรัฐ" : "For government agencies",
    lang === "th" ? "ข้อมูลประกอบการจัดซื้อจัดจ้างและการร่าง TOR" : "Information for procurement and TOR drafting");

/** ปุ่มดาวน์โหลดที่ยังไม่มีไฟล์: แสดงเป็นกรอบเส้นประพร้อม TODO แทนลิงก์เสีย */
function PendingFile({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex min-h-11 items-center gap-3 rounded-lg border border-dashed border-line-strong px-4 py-2 text-sm">
      <svg aria-hidden viewBox="0 0 24 24" className="size-5 shrink-0 text-muted" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
      </svg>
      <Todo>{children}</Todo>
    </p>
  );
}

export default function Government({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const sections = [
    { id: "company", title: t("ข้อมูลนิติบุคคลและคุณสมบัติผู้เสนอราคา", "Company registration and bidder qualifications") },
    { id: "standards", title: t("มาตรฐานและใบรับรอง", "Standards and certifications") },
    { id: "security", title: t("แนวทางความปลอดภัย, PDPA, ที่ตั้งข้อมูล", "Security, PDPA and data location") },
    { id: "deployment", title: t("รูปแบบการติดตั้ง", "Deployment options") },
    { id: "tor", title: t("ขอข้อมูลประกอบการร่าง TOR และราคากลาง", "Request information for TOR and reference pricing") },
    { id: "profile", title: "Company profile" },
  ];
  const body: Record<string, React.ReactNode> = {
    company: (
      <dl className="divide-y divide-line border-y border-line">
        {[
          t("ชื่อนิติบุคคล", "Registered name"),
          t("เลขทะเบียนนิติบุคคล", "Company registration number"),
          t("ที่อยู่ตามทะเบียน", "Registered address"),
          t("คุณสมบัติผู้เสนอราคา", "Bidder qualifications"),
        ].map((k) => (
          <div key={k} className="grid gap-1 py-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6">
            <dt className="text-muted">{k}</dt>
            <dd><Todo>{k}</Todo></dd>
          </div>
        ))}
      </dl>
    ),
    standards: (
      <ul className="grid gap-4 sm:grid-cols-2">
        {site.iso.map((s) => (
          <li key={s} className="card p-6">
            <p className="text-xl font-bold text-white">{s}</p>
            <div className="mt-5"><PendingFile>{t("ไฟล์ใบรับรองฉบับปัจจุบัน", "Current certificate file")}</PendingFile></div>
          </li>
        ))}
      </ul>
    ),
    security: (
      <ul className="grid gap-4 sm:grid-cols-3">
        {[t("แนวทางความปลอดภัย", "Security practices"), "PDPA", t("ที่ตั้งข้อมูล", "Data location")].map((k) => (
          <li key={k} className="card p-6">
            <h3 className="text-lg font-bold text-white">{k}</h3>
            <p className="mt-3 text-sm"><Todo>{k}</Todo></p>
          </li>
        ))}
      </ul>
    ),
    deployment: (
      <ul className="grid gap-4 sm:grid-cols-3">
        {[
          { k: "On-premise", d: "M4 4h16v7H4zM4 13h16v7H4zM8 7.5h.01M8 16.5h.01M12 7.5h4M12 16.5h4" },
          { k: t("Cloud ภาครัฐ", "Government cloud"), d: "M7 18a4 4 0 0 1-.5-8 6 6 0 0 1 11.5 1.5A3.5 3.5 0 0 1 17.5 18H7z" },
          { k: "Hybrid", d: "M3 13h8v7H3zM6 16.5h.01M14 11a3 3 0 0 1-.3-6 4.5 4.5 0 0 1 8.3 1.5A2.5 2.5 0 0 1 21 11h-7zM7 13V9h7M17 11v5h-6" },
        ].map(({ k, d }) => (
          <li key={k} className="card p-6">
            <IconTile d={d} />
            <h3 className="text-xl font-bold text-white">{k}</h3>
          </li>
        ))}
      </ul>
    ),
    tor: (
      <div className="flex flex-col items-start gap-5 rounded-3xl border border-brand bg-brand-soft p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
        <p className="text-lg text-white">{t("ข้อมูลประกอบการร่าง TOR และราคากลาง", "Information for TOR drafting and reference pricing")}</p>
        <Link href={href(lang, "/contact?topic=solution")} className="btn-primary shrink-0">{t("ขอข้อมูล", "Request information")}</Link>
      </div>
    ),
    profile: <PendingFile>{t("Company profile ไฟล์ PDF", "Company profile PDF")}</PendingFile>,
  };

  return (
    <>
      <PageHeader title={t("สำหรับหน่วยงานรัฐ", "For government agencies")}
        intro={t("ข้อมูลประกอบการจัดซื้อจัดจ้างและการร่าง TOR", "Information for procurement and TOR drafting")} />
      <div className="container-x grid grid-cols-1 gap-10 py-12 sm:py-16 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-14">
        <nav aria-label={t("หัวข้อในหน้านี้", "On this page")} className="lg:sticky lg:top-24 lg:self-start">
          <p className="mb-3 text-sm font-semibold text-muted">{t("หัวข้อในหน้านี้", "On this page")}</p>
          <ol className="grid gap-1 border-l border-line sm:grid-cols-2 lg:grid-cols-1">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="-ml-px flex min-h-11 items-center border-l-2 border-transparent py-2 pl-4 text-sm text-ink hover:border-accent hover:text-accent">
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div>
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24 border-b border-line py-10 first:pt-0 last:border-b-0">
              <h2 className="mb-6 text-2xl font-bold text-white">{s.title}</h2>
              {body[s.id]}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
