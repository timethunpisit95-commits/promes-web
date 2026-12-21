import { tr, type Lang } from "@/lib/i18n";

/**
 * โครงสร้างกลุ่มบริษัท: Promes อยู่บน มีเส้นเดียวลากลงไปหา Tree(3) Intelligence
 * บนเส้นมีป้าย "บริษัทในเครือ" และจุดแสงเล็กหนึ่งจุดวิ่งช้าๆ จากบนลงล่าง (ปิดเมื่อผู้ใช้ตั้งค่าลดการเคลื่อนไหว)
 */
export function GroupWeb({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const box = "relative z-10 w-full rounded-2xl border bg-card p-6 text-center sm:p-7";
  const node = "absolute left-1/2 size-3 -translate-x-1/2 rounded-full border-2 border-accent bg-bg";
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center">
      <div className={`${box} border-brand`}>
        <h3 className="text-2xl font-bold text-white">Promes</h3>
        <p className="mt-2 text-muted">{t("Solution, ที่ปรึกษา, พัฒนาและส่งมอบระบบให้หน่วยงานรัฐ, ตัวแทน Dify ในไทย",
          "Solutions, consulting, system development and delivery for government agencies; Dify representative in Thailand")}</p>
      </div>

      <div className="relative h-28 w-full">
        <span aria-hidden className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-gradient-to-b from-brand to-accent" />
        <span aria-hidden className={`${node} -top-1.5`} />
        <span aria-hidden className={`${node} -bottom-1.5`} />
        <span aria-hidden className="group-flow absolute left-1/2 top-0 size-2 -translate-x-1/2 rounded-full bg-white shadow-[0_0_10px_2px_var(--color-accent)] motion-reduce:hidden" />
        <span className="absolute left-1/2 top-1/2 ml-4 -translate-y-1/2 whitespace-nowrap rounded-full border border-line-strong bg-bg px-3 py-1 text-sm font-semibold text-accent">
          {t("บริษัทในเครือ", "Group company")}
        </span>
      </div>

      <div className={`${box} border-line-strong`}>
        <h3 className="text-2xl font-bold text-white">Tree(3) Intelligence</h3>
        <p className="mt-2 text-muted">{t("Product ด้าน AI เช่น Tressence", "AI products such as Tressence")}</p>
      </div>
    </div>
  );
}
