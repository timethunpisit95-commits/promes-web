import Link from "next/link";
import { notFound } from "next/navigation";
import { getAll, getOne, splitSections } from "@/lib/content";
import { href, tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHeader, Section } from "@/components/Section";
import { Mdx } from "@/components/Mdx";
import { SolutionIcon } from "@/components/SolutionIcon";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { CTASection } from "@/components/CTASection";
import { Todo } from "@/components/Todo";

export const params = (lang: Lang) => getAll("solutions", lang).map((s) => ({ slug: s.slug }));

export function meta(lang: Lang, slug: string) {
  const s = getOne("solutions", lang, slug);
  return s ? pageMeta(lang, `/solutions/${slug}`, s.title, s.summary) : {};
}

export default function SolutionDetail({ lang, slug }: { lang: Lang; slug: string }) {
  const t = tr(lang);
  const s = getOne("solutions", lang, slug);
  if (!s) notFound();
  const related = getAll("case-studies", lang).filter((c) => c.solution === slug);
  const { lead, sections } = splitSections(s.body);
  return (
    <>
      <PageHeader
        title={s.title}
        intro={s.summary}
        top={
          <>
            <Link href={href(lang, "/solutions")} className="mb-6 inline-flex min-h-11 items-center font-semibold text-accent hover:underline">
              {t("← Solutions ภาครัฐ", "← Government solutions")}
            </Link>
            <SolutionIcon slug={s.slug} />
          </>
        }
      />
      <div className="container-x py-8 sm:py-12">
        {lead && <div className="py-8"><Mdx source={lead} /></div>}
        {sections.map((x) => (
          <section key={x.title} className="grid gap-5 border-b border-line py-10 last:border-b-0 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
            <h2 className="text-2xl font-bold text-white">{x.title}</h2>
            <Mdx source={x.body} />
          </section>
        ))}
      </div>
      <Section tone="soft" title={t("ผลงานที่เกี่ยวข้อง", "Related work")}>
        {related.length ? (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((c) => <li key={c.slug}><CaseStudyCard lang={lang} item={c} /></li>)}
          </ul>
        ) : (
          <p><Todo>{t("ผลงานที่เกี่ยวข้องกับ solution นี้", "Case studies for this solution")}</Todo></p>
        )}
      </Section>
      <CTASection lang={lang} title={t("ขอคำปรึกษาเรื่องนี้", "Discuss this solution with us")} />
    </>
  );
}
