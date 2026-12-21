import Link from "next/link";
import { getAll } from "@/lib/content";
import { href, tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { Section } from "@/components/Section";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { NewsCard } from "@/components/NewsCard";
import { StatBlock } from "@/components/StatBlock";
import { ProcessSteps } from "@/components/ProcessSteps";
import { SolutionCard } from "@/components/SolutionCard";
import { CTASection } from "@/components/CTASection";
import { Todo } from "@/components/Todo";

export const meta = (lang: Lang) => {
  const m = pageMeta(lang, "/",
    lang === "th" ? "Promes — AI Solution สำหรับหน่วยงานภาครัฐไทย" : "Promes — AI Solutions for Thai Government Agencies",
    lang === "th"
      ? "AI Solution สำหรับหน่วยงานภาครัฐไทย ตั้งแต่ที่ปรึกษาจนถึงระบบใช้งานจริง บนแพลตฟอร์ม Dify"
      : "AI solutions for Thai government agencies, from consulting to production systems, built on the Dify platform");
  // ชื่อหน้าแรกมีคำว่า Promes อยู่แล้ว ไม่ให้ layout ต่อ "| Promes" ซ้ำ
  return { ...m, title: { absolute: String(m.title) } };
};

export default function Home({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const solutions = getAll("solutions", lang);
  const cases = getAll("case-studies", lang).slice(0, 3);
  const news = getAll("news", lang).slice(0, 3);

  return (
    <>
      <Hero
        eyebrow={t("ตัวแทน Dify แต่เพียงผู้เดียวในประเทศไทย", "Exclusive Dify representative in Thailand")}
        title={t("AI Solution สำหรับหน่วยงานภาครัฐไทย", "AI Solutions for Thai Government Agencies")}
        subtitle={t("ตั้งแต่ที่ปรึกษาจนถึงระบบใช้งานจริง บนแพลตฟอร์ม Dify", "From consulting to production systems, built on the Dify platform")}
        primary={{ label: t("ปรึกษาโครงการ", "Discuss your project"), href: href(lang, "/contact") }}
        secondary={{ label: t("ดู Solutions", "View solutions"), href: href(lang, "/solutions") }}
      />
      <TrustBar lang={lang} />

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Dify</h2>
            <p className="mt-4 text-lg text-muted">
              {t("แพลตฟอร์ม open-source สำหรับสร้าง AI application โดย Promes เป็นตัวแทน Dify แต่เพียงผู้เดียวในประเทศไทย",
                 "An open-source platform for building AI applications. Promes is the exclusive Dify representative in Thailand.")}
            </p>
            <Link href={href(lang, "/dify")} className="btn-primary mt-7">{t("รู้จัก Dify Thailand", "About Dify Thailand")}</Link>
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {["LLMOps", "Workflow", "RAG", "Agent"].map((x) => (
              <li key={x} className="flex items-center gap-4 py-4 text-lg font-semibold text-white">
                <span aria-hidden className="size-2 rounded-full bg-accent" />{x}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="soft" title={t("Solutions ภาครัฐ", "Government solutions")}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((x) => <li key={x.slug}><SolutionCard lang={lang} item={x} /></li>)}
        </ul>
      </Section>

      <Section title={t("ผลงานเด่น", "Featured work")}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((c) => <li key={c.slug}><CaseStudyCard lang={lang} item={c} /></li>)}
        </ul>
      </Section>

      <Section tone="soft" title={t("ขั้นตอนการทำงาน", "How we work")}>
        <ProcessSteps steps={lang === "th"
          ? ["ที่ปรึกษา", "ออกแบบ", "พัฒนา", "ส่งมอบ", "MA"]
          : ["Consult", "Design", "Develop", "Deliver", "MA"]} />
      </Section>

      <Section title={t("Products จากบริษัทในเครือ Tree(3)", "Products from our group company Tree(3)")}>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="card p-6">
            <h3 className="text-xl font-bold text-white">Tressence</h3>
            <p className="mt-2 text-muted">Intelligent Document Extraction (OCR + LLM)</p>
          </div>
          <div className="card p-6"><Todo>{t("Product อื่นของ Tree(3)", "Other Tree(3) products")}</Todo></div>
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-accent">
          <Link href={href(lang, "/products")}>{t("ดู Products →", "View products →")}</Link>
          <a href={site.tree3Url} rel="noopener">tree3.asia ↗</a>
        </div>
      </Section>

      <section aria-label={t("ตัวเลขสรุป", "Key figures")} className="border-y border-line bg-surface py-12">
        <div className="container-x grid gap-8 text-center sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-line">
          <StatBlock value={<span className="text-base"><Todo>{t("จำนวน", "Number")}</Todo></span>} label={t("โครงการ", "Projects")} />
          <StatBlock value={<span className="text-base"><Todo>{t("จำนวน", "Number")}</Todo></span>} label={t("หน่วยงาน", "Agencies")} />
          <StatBlock value={<span className="text-base"><Todo>{t("จำนวน", "Number")}</Todo></span>} label={t("ปีประสบการณ์", "Years of experience")} />
        </div>
      </section>

      <Section title={t("ข่าวและกิจกรรมล่าสุด", "Latest news and activities")}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {news.map((n) => <li key={n.slug}><NewsCard lang={lang} item={n} /></li>)}
        </ul>
        <Link href={href(lang, "/news")} className="mt-6 inline-block font-semibold text-accent">{t("ดูข่าวสารทั้งหมด →", "All news →")}</Link>
      </Section>

      <CTASection lang={lang} />
    </>
  );
}
