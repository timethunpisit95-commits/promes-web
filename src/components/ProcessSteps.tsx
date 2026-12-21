"use client";
import { useEffect, useRef, useState } from "react";

const STEP_MS = 450;

/**
 * ไทม์ไลน์ขั้นตอนทำงาน: เส้นวิ่งเติมเต็มครั้งเดียวเมื่อเลื่อนมาถึง
 * ค่าเริ่มต้นคือแสดงครบทุกขั้น จึงอ่านได้แม้ไม่มี JS หรือผู้ใช้ตั้งค่าลดการเคลื่อนไหว
 */
export function ProcessSteps({ steps }: { steps: string[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [state, setState] = useState<"done" | "waiting" | "running">("done");

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < innerHeight * 0.8) return;
    setState("waiting");
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setState("running");
      io.disconnect();
    }, { rootMargin: "0px 0px -20% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const on = state !== "waiting";
  const animate = state === "running";
  const half = `${50 / steps.length}%`;
  return (
    <div className="relative" style={{ "--half": half } as React.CSSProperties}>
      <div aria-hidden className="absolute bottom-6 left-[23px] top-6 w-0.5 bg-line sm:bottom-auto sm:left-(--half) sm:right-(--half) sm:top-[31px] sm:h-0.5 sm:w-auto">
        <div
          className={`size-full origin-top bg-accent sm:origin-left ${on ? "scale-100" : "scale-x-100 scale-y-0 sm:scale-x-0 sm:scale-y-100"}`}
          style={{ transition: animate ? `scale ${STEP_MS * (steps.length - 1)}ms linear` : "none" }}
        />
      </div>
      <ol ref={ref} className="relative flex flex-col gap-7 sm:flex-row sm:gap-0">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-4 sm:flex-1 sm:flex-col sm:gap-4 sm:text-center">
            <span
              aria-hidden
              className={`grid size-12 shrink-0 place-items-center rounded-full border-2 text-lg font-bold sm:size-16 sm:text-2xl ${on ? "border-accent bg-brand text-white" : "border-line-strong bg-card text-muted"}`}
              style={{ transition: animate ? `background-color 250ms ${i * STEP_MS}ms, border-color 250ms ${i * STEP_MS}ms, color 250ms ${i * STEP_MS}ms` : "none" }}
            >
              {i + 1}
            </span>
            <span className="text-lg font-semibold text-white sm:text-xl">{s}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
