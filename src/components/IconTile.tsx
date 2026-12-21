/** ไอคอนเส้นในกรอบสี่เหลี่ยม ใช้ร่วมกันทั้งเว็บ (d = path ขนาด 24×24) */
export function IconTile({ d }: { d: string }) {
  return (
    <span aria-hidden className="mb-4 grid size-11 place-items-center rounded-lg bg-brand-soft text-accent">
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
      </svg>
    </span>
  );
}
