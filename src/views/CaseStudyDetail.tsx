import Link from "next/link";
import { notFound } from "next/navigation";
import { getAll, getOne, splitSections } from "@/lib/content";
import { href, tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/Section";
import { Mdx } from "@/components/Mdx";
import { CTASection } from "@/components/CTASection";

export const params = (lang: Lang) => getAll("case-studies", lang).map((c) => ({ slug: c.slug }));

export function meta(lang: Lang, slug: string) {
  const c = getOne("case-studies", lang, slug);
  return c ? pageMeta(lang, `/case-studies/${slug}`, c.title, c.summary) : {};
}

export default function CaseStudyDetail({ lang, slug }: { lang: Lang; slug: string }) {
  const t = tr(lang);
  const c = getOne("case-studies", lang, slug);
  if (!c) notFound();
  const sol = c.solution ? getOne("solutions", lang, c.solution) : undefined;
  const facts: [string, React.ReactNode][] = [
    [t("หน่วยงาน", "Agency"), c.agency],
    [t("ประเภทหน่วยงาน", "Agency type"), c.agencyType],
    [t("ระยะเวลา", "Duration"), c.duration],
    ["Solution", sol && <Link href={href(lang, `/solutions/${sol.slug}`)} className="text-accent hover:underline">{sol.title}</Link>],
  ].filter(([, v]) => v) as [string, React.ReactNode][];
  const { lead, sections } = splitSections(c.body);
  return (
    <>
      <PageHeader
        title={c.title}
        intro={c.summary}
        top={
          <Link href={href(lang, "/case-studies")} className="mb-6 inline-flex min-h-11 items-center font-semibold text-accent hover:underline">
            {t("← ผลงานทั้งหมด", "← All case studies")}
          </Link>
        }
      />
      <div className="container-x py-8 sm:py-12">
        <dl className="card grid gap-px overflow-hidden bg-line sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col">
          {facts.map(([k, v]) => (
            <div key={k} className="bg-card p-5">
              <dt className="text-sm text-muted">{k}</dt>
              <dd className="mt-1 font-semibold text-white">{v}</dd>
            </div>
          ))}
        </dl>
        {lead && <div className="py-8"><Mdx source={lead} /></div>}
        {sections.map((x) => (
          <section key={x.title} className="grid gap-5 border-b border-line py-10 last:border-b-0 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
            <h2 className="text-2xl font-bold text-white">{x.title}</h2>
            <Mdx source={x.body} />
          </section>
        ))}
      </div>
      <CTASection lang={lang} />
    </>
  );
}
