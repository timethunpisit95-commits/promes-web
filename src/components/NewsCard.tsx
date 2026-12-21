import Link from "next/link";
import { formatDate, type Entry } from "@/lib/content";
import { href, type Lang } from "@/lib/i18n";
import { Todo } from "@/components/Todo";

export const newsCategories = {
  activity: { th: "กิจกรรม", en: "Activities" },
  article: { th: "บทความ", en: "Articles" },
  press: { th: "ข่าวประชาสัมพันธ์", en: "Press releases" },
} as const;

export function NewsCard({ lang, item, as: H = "h3" }: { lang: Lang; item: Entry; as?: "h2" | "h3" }) {
  const cat = newsCategories[item.category as keyof typeof newsCategories];
  const date = formatDate(item.date, lang);
  return (
    <Link href={href(lang, `/news/${item.slug}`)} className="card group flex h-full flex-col p-6 transition-colors hover:border-accent">
      <p className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
        {cat && <span className="rounded-md border border-line-strong px-2 py-0.5 font-semibold text-accent">{cat[lang]}</span>}
        <span className="inline-flex items-center gap-1.5 text-xs">
          <svg aria-hidden viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
          </svg>
          {date ? <time dateTime={item.date}>{date}</time> : <Todo>{lang === "th" ? "วันที่" : "Date"}</Todo>}
        </span>
      </p>
      <H className="mt-4 text-lg font-bold text-white group-hover:text-accent">{item.title}</H>
      <p className="mt-2 text-muted">{item.summary}</p>
      <span aria-hidden className="mt-auto pt-5 font-semibold text-accent">→</span>
    </Link>
  );
}
