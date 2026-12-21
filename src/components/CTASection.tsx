import Link from "next/link";
import { href, tr, type Lang } from "@/lib/i18n";

export function CTASection({ lang, title }: { lang: Lang; title?: string }) {
  const t = tr(lang);
  return (
    <section className="py-16">
      <div className="container-x">
        <div className="flex flex-col items-start gap-6 rounded-3xl border border-brand bg-brand-soft p-8 sm:flex-row sm:items-center sm:justify-between sm:p-12">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            {title ?? t("พร้อมเริ่มโครงการ AI ของหน่วยงานคุณ", "Ready to start your agency's AI project?")}
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link href={href(lang, "/contact?topic=solution")} className="btn-primary">{t("ขอคำปรึกษา", "Request a consultation")}</Link>
            <Link href={href(lang, "/contact?intent=demo")} className="btn-ghost">{t("ขอ demo", "Request a demo")}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
