import { ImageResponse } from "next/og";

// ภาพ Open Graph (1200x630) สร้างครั้งเดียวตอน build ใช้เป็นภาพตัวอย่างเวลาแชร์ลิงก์
// ใช้ข้อความอังกฤษเพราะฟอนต์เริ่มต้นของ next/og ไม่มีตัวอักษรไทย
// [TODO: เปลี่ยนเป็นภาพตามแบรนด์เมื่อได้โลโก้และ brand guideline]
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
        padding: 80, background: "linear-gradient(135deg, #0b1020 0%, #1a2747 100%)", color: "white" }}>
        <div style={{ fontSize: 44, fontWeight: 700 }}>Promes</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1, maxWidth: 900 }}>AI Solutions for Thai Government Agencies</div>
          <div style={{ marginTop: 28, fontSize: 32, color: "#8fb0ff" }}>From consulting to production, built on Dify</div>
        </div>
        <div style={{ height: 8, width: 220, background: "#2f5fe0", borderRadius: 4 }} />
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
