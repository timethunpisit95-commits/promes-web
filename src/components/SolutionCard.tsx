import Link from "next/link";
import type { Entry } from "@/lib/content";
import { SolutionIcon } from "./SolutionIcon";
import { href, type Lang } from "@/lib/i18n";

export function SolutionCard({ lang, item, as: Heading = "h3" }: { lang: Lang; item: Entry; as?: "h2" | "h3" }) {
  return (
    <Link
      href={href(lang, `/solutions/${item.slug}`)}
      className="group flex h-full flex-col rounded-xl border border-line bg-card p-6 transition-colors hover:border-accent"
    >
      <SolutionIcon slug={item.slug} />
      <Heading className="text-lg font-bold group-hover:text-accent">{item.title}</Heading>
      <p className="mt-2 text-muted">{item.summary}</p>
      <span className="mt-auto pt-5 font-semibold text-accent" aria-hidden>
        {lang === "th" ? "ดูรายละเอียด →" : "Learn more →"}
      </span>
    </Link>
  );
}
