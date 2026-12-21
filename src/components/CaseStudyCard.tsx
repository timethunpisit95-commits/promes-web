import Link from "next/link";
import type { Entry } from "@/lib/content";
import { href, type Lang } from "@/lib/i18n";

export function CaseStudyCard({ lang, item, as: H = "h3" }: { lang: Lang; item: Entry; as?: "h2" | "h3" }) {
  return (
    <Link href={href(lang, `/case-studies/${item.slug}`)} className="card group flex h-full flex-col overflow-hidden transition-colors hover:border-accent">
      <div className="h-1 bg-gradient-to-r from-brand to-accent" aria-hidden />
      <div className="flex flex-1 flex-col p-6">
        {item.agencyType && (
          <p className="self-start rounded-md border border-line-strong px-2 py-0.5 text-sm font-semibold text-accent">{item.agencyType}</p>
        )}
        {item.agency && <p className="mt-4 text-sm text-muted">{item.agency}</p>}
        <H className="mt-1 text-lg font-bold text-white group-hover:text-accent">{item.title}</H>
        <p className="mt-2 text-muted">{item.summary}</p>
        <span aria-hidden className="mt-auto pt-5 font-semibold text-accent">→</span>
      </div>
    </Link>
  );
}
