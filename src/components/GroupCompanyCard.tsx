import Image from "next/image";
import Link from "next/link";
import { href, tr, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { Todo } from "@/components/Todo";
import tree3Logo from "../../public/images/group/tree3-logo.png";

/** การ์ดบริษัทในเครือ: โลโก้และข้อมูลบริษัท (ซ้าย) กับรายการ product (ขวา) */
export function GroupCompanyCard({ lang, name = "Tree(3)", showProductsLink = true }: { lang: Lang; name?: string; showProductsLink?: boolean }) {
  const t = tr(lang);
  return (
    <div className="card grid gap-6 p-6 sm:p-8 md:grid-cols-[2fr_3fr] md:gap-10">
      <div className="md:border-r md:border-line md:pr-10">
        {/* โลโก้สีน้ำเงินบนพื้นขาว ให้อ่านออกบนพื้นเว็บสีเข้ม */}
        <div className="inline-flex rounded-xl bg-white px-5 py-4">
          <Image src={tree3Logo} alt="Tree(3) Intelligence" className="h-12 w-auto sm:h-14" sizes="200px" />
        </div>
        <p className="mt-5 inline-flex rounded-full border border-brand bg-brand-soft px-3 py-1 text-sm font-semibold text-accent">
          {t("บริษัทในเครือ Promes", "A Promes group company")}
        </p>
        <h3 className="mt-3 text-2xl font-bold text-white">{name}</h3>
        <p className="mt-2 text-muted">{t("Product ด้าน AI เช่น Tressence", "AI products such as Tressence")}</p>
        <p className="mt-2"><Todo>{t("คำอธิบายบริษัท Tree(3)", "Tree(3) company description")}</Todo></p>
        <a href={site.tree3Url} rel="noopener" className="mt-4 inline-flex min-h-11 items-center font-semibold text-accent hover:underline">tree3.asia ↗</a>
      </div>
      <div>
        <h4 className="text-sm text-muted">Products</h4>
        <ul className="mt-2 divide-y divide-line border-y border-line">
          <li className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-lg font-semibold text-white">Tressence</span>
            <span className="text-muted">Intelligent Document Extraction (OCR + LLM)</span>
          </li>
          <li className="py-4"><Todo>{t("Product อื่นของ Tree(3)", "Other Tree(3) products")}</Todo></li>
        </ul>
        {showProductsLink && (
          <Link href={href(lang, "/products")} className="mt-5 inline-flex min-h-11 items-center font-semibold text-accent">{t("ดู Products →", "View products →")}</Link>
        )}
      </div>
    </div>
  );
}
