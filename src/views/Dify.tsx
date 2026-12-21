import { tr, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHeader, Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { IconTile } from "@/components/IconTile";
import { Todo } from "@/components/Todo";

export const meta = (lang: Lang) =>
  pageMeta(lang, "/dify", "Dify Thailand",
    lang === "th" ? "Dify แพลตฟอร์มสร้าง AI application และ Promes ตัวแทนแต่เพียงผู้เดียวในประเทศไทย"
      : "Dify, the platform for building AI applications, and Promes, its exclusive representative in Thailand");

const capabilities = [
  { th: "รองรับ LLM หลายค่าย", en: "Supports multiple LLM providers", d: "M12 3l9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5" },
  { th: "Agent framework", en: "Agent framework", d: "M5 8h14v11H5zM12 8V4M9 13h.01M15 13h.01M9.5 16h5M2 12v3M22 12v3" },
  { th: "Low-code workflow", en: "Low-code workflow", d: "M3 4h6v5H3zM15 4h6v5h-6zM9 15h6v5H9zM6 9v3h12V9M12 12v3" },
  { th: "RAG engine", en: "RAG engine", d: "M4 6c0-4 14-4 14 0v4M4 6c0 4 14 4 14 0M4 6v12c0 2 3 3 6 3M16 13a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM18.5 19l3 3" },
  { th: "API", en: "API", d: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" },
];

export default function Dify({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const editions = ["Community", "Enterprise", t("การติดตั้ง on-premise", "On-premise deployment")];
  const services = lang === "th"
    ? ["ติดตั้ง", "ปรับแต่ง", "อบรม", "Support ภาษาไทย", "MA"]
    : ["Installation", "Customization", "Training", "Thai-language support", "MA"];
  const reasons = [
    {
      title: t("ข้อมูลอยู่ในหน่วยงาน", "Data stays within the agency"),
      text: t("ติดตั้ง Dify แบบ on-premise บนเครื่องของหน่วยงานได้ เอกสารและประวัติการใช้งานจึงเก็บอยู่ในระบบของหน่วยงานเอง และเมื่อใช้คู่กับ LLM ที่ติดตั้งภายใน ข้อมูลที่ส่งให้ AI ประมวลผลก็ไม่ต้องออกไปภายนอก",
        "Dify can be installed on-premise on the agency's own servers, so documents and usage history are stored in the agency's systems. Paired with an LLM hosted in-house, data sent to the AI does not have to leave the agency either."),
    },
    {
      title: t("ตรวจสอบได้", "Auditable"),
      text: t("ดูย้อนหลังได้ว่าผู้ใช้ถามอะไร ระบบตอบอะไร และ workflow ทำงานผ่านขั้นตอนใดบ้าง อีกทั้ง Dify เปิดเผย source code ทีม IT จึงตรวจสอบการทำงานของแพลตฟอร์มได้",
        "Review what users asked, how the system answered and which steps each workflow ran. Dify's source code is also open, so IT teams can inspect how the platform works."),
    },
    {
      title: t("ไม่ผูกกับ LLM ค่ายเดียว", "Not locked in to a single LLM provider"),
      text: t("เลือก LLM ให้เหมาะกับงาน งบประมาณ และระดับความลับของข้อมูลได้ เมื่อต้องการเปลี่ยนรุ่นหรือเปลี่ยนค่าย ก็ปรับที่การตั้งค่าโมเดลโดยไม่ต้องสร้างระบบใหม่ทั้งหมด",
        "Choose an LLM that fits the task, the budget and the sensitivity of the data. To change models or providers, update the model settings instead of rebuilding the whole system."),
    },
  ];

  return (
    <>
      <PageHeader
        title="Dify Thailand"
        intro={t("รู้จัก Dify สิทธิ์ตัวแทนในไทย และบริการรอบ Dify", "About Dify, its representation in Thailand and related services")}
        actions={<a href="#request" className="btn-primary">{t("ขอข้อมูล / ขอ demo", "Request information or a demo")}</a>}
      />

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">{t("Dify คืออะไร", "What is Dify?")}</h2>
            <p className="mt-4 text-lg text-muted">
              {t("แพลตฟอร์ม open-source สำหรับสร้าง AI application", "An open-source platform for building AI applications")}
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-3">
            {["LLMOps", "Workflow", "RAG", "Agent"].map((x) => (
              <li key={x} className="card px-5 py-6 text-center text-lg font-semibold text-white">{x}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="soft">
        <div className="grid items-center gap-8 rounded-3xl border border-brand bg-brand-soft p-8 sm:p-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div>
            <h2 className="font-semibold text-accent">{t("สถานะตัวแทนในประเทศไทย", "Our status in Thailand")}</h2>
            <p className="mt-3 text-balance text-2xl font-bold leading-snug text-white sm:text-3xl">
              {t("Promes เป็นตัวแทน Dify แต่เพียงผู้เดียวในประเทศไทย", "Promes is the exclusive Dify representative in Thailand")}
            </p>
          </div>
          <div className="grid min-h-40 place-items-center rounded-2xl border border-dashed border-line-strong bg-card p-6 text-center">
            <div><Todo>{t("เอกสารหรือโลโก้ยืนยันสถานะตัวแทน Dify", "Document or logo confirming Dify representation")}</Todo></div>
          </div>
        </div>
      </Section>

      <Section title={t("ความสามารถหลัก", "Key capabilities")}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {capabilities.map((c) => (
            <li key={c.en} className="card flex items-center gap-4 p-5 *:first:mb-0 sm:block sm:*:first:mb-4">
              <IconTile d={c.d} />
              <h3 className="font-semibold text-white">{c[lang]}</h3>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="soft" title={t("รุ่นและ license", "Editions and licensing")}>
        <ul className="grid gap-5 lg:grid-cols-3">
          {editions.map((e) => (
            <li key={e} className="card p-6">
              <h3 className="text-xl font-bold text-white">{e}</h3>
              <p className="mt-4"><Todo>{t("รายละเอียดและ license", "Details and licensing")}</Todo></p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">{t("บริการรอบ Dify", "Dify services")}</h2>
          <ul className="divide-y divide-line border-y border-line">
            {services.map((x) => (
              <li key={x} className="flex items-center gap-4 py-4 text-lg font-semibold text-white">
                <span aria-hidden className="size-2 shrink-0 rounded-full bg-accent" />{x}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="soft" title={t("เหตุผลที่เหมาะกับภาครัฐ", "Why it suits the public sector")}>
        <ul className="grid gap-8 lg:grid-cols-3">
          {reasons.map((r) => (
            <li key={r.title} className="border-t-2 border-accent pt-5">
              <h3 className="text-xl font-bold text-white sm:text-2xl">{r.title}</h3>
              <p className="mt-3 text-muted">{r.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t("ตัวอย่างการใช้งานและ template", "Use cases and templates")}>
        <p><Todo>{t("ตัวอย่างการใช้งานและ template", "Use cases and templates")}</Todo></p>
      </Section>

      <Section tone="soft" title="FAQ">
        <p><Todo>{t("คำถามที่พบบ่อย", "Frequently asked questions")}</Todo></p>
      </Section>

      <Section id="request" title={t("ขอข้อมูล / ขอ demo", "Request information or a demo")}>
        <div className="card p-6 sm:p-10"><ContactForm lang={lang} defaultTopic="dify" /></div>
      </Section>
    </>
  );
}
