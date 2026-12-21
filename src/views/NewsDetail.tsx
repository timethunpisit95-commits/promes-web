import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getAll, getOne } from "@/lib/content";
import { href, tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHeader, Section } from "@/components/Section";
import { Mdx } from "@/components/Mdx";
import { Diagram } from "@/components/Diagram";
import { NewsCard, newsCategories } from "@/components/NewsCard";
import { Todo } from "@/components/Todo";

export const params = (lang: Lang) => getAll("news", lang).map((n) => ({ slug: n.slug }));

export function meta(lang: Lang, slug: string) {
  const n = getOne("news", lang, slug);
  return n ? pageMeta(lang, `/news/${slug}`, n.title, n.summary, { publishedTime: n.date }) : {};
}

export default function NewsDetail({ lang, slug }: { lang: Lang; slug: string }) {
  const t = tr(lang);
  const all = getAll("news", lang);
  const n = all.find((x) => x.slug === slug);
  if (!n) notFound();
  const cat = newsCategories[n.category as keyof typeof newsCategories];
  const more = all.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <>
      <PageHeader
        title={n.title}
        intro={[cat?.[lang], formatDate(n.date, lang)].filter(Boolean).join(" · ")}
        top={
          <Link href={href(lang, "/news")} className="mb-6 inline-flex min-h-11 items-center font-semibold text-accent hover:underline">
            {t("← ข่าวสารทั้งหมด", "← All news")}
          </Link>
        }
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-14">
          <div>
            <div className="text-lg"><Mdx source={n.body} /></div>
            <div className="mt-10">
              <Diagram src={n.cover || undefined} alt={n.title}>
                <Todo>{t("ภาพกิจกรรม", "Event photo")}</Todo>
              </Diagram>
            </div>
          </div>
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <dl className="card divide-y divide-line">
              <div className="p-5">
                <dt className="text-sm text-muted">{t("หมวด", "Category")}</dt>
                <dd className="mt-1 font-semibold text-white">{cat?.[lang] ?? "-"}</dd>
              </div>
              <div className="p-5">
                <dt className="text-sm text-muted">{t("วันที่จัดกิจกรรม", "Event date")}</dt>
                <dd className="mt-1 font-semibold text-white">
                  {n.date ? <time dateTime={n.date}>{formatDate(n.date, lang, "long")}</time> : <Todo>{t("วันที่", "Date")}</Todo>}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </Section>
      {more.length > 0 && (
        <Section tone="soft" title={t("ข่าวสารอื่น", "More news")}>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((m) => <li key={m.slug}><NewsCard lang={lang} item={m} /></li>)}
          </ul>
        </Section>
      )}
    </>
  );
}
