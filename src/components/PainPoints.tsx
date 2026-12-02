"use client";

import { useEffect, useRef, useState } from "react";
import { painPoints } from "@/content/site";
import { Container, SectionHeading, delay } from "./ui";
import { ChevronLeft, ChevronRight } from "./icons";

export default function PainPoints() {
  const track = useRef<HTMLUListElement>(null);
  const [pos, setPos] = useState({ start: true, end: false, ratio: 0 });

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  // ติดตามตำแหน่งเลื่อน → ปิดปุ่มที่ไปต่อไม่ได้ + แถบบอกตำแหน่ง
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setPos({ start: el.scrollLeft < 4, end: el.scrollLeft > max - 4, ratio: max > 0 ? el.scrollLeft / max : 1 });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const arrow =
    "rounded-full border border-ink/20 bg-white p-3 transition hover:border-ink active:scale-90 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-ink/20";

  return (
    <section className="bg-surface py-20 md:py-28">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading align="left" eyebrow="ปัญหาที่พบบ่อย" title="Pain Point ของ SME ในการจ้างพนักงาน IT ประจำ" />
          <div className="flex gap-2" data-reveal style={delay(200)}>
            <button onClick={() => scroll(-1)} disabled={pos.start} aria-label="เลื่อนซ้าย" className={arrow}>
              <ChevronLeft />
            </button>
            <button onClick={() => scroll(1)} disabled={pos.end} aria-label="เลื่อนขวา" className={arrow}>
              <ChevronRight />
            </button>
          </div>
        </div>

        <ul ref={track} className="no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 pt-2 md:mx-0 md:scroll-px-0 md:gap-6 md:px-0">
          {painPoints.map((p, i) => (
            <li
              key={p.title}
              data-reveal="right"
              style={delay(i * 70)}
              className="group flex w-[82%] shrink-0 snap-start flex-col rounded-[var(--radius-card)] bg-white p-8 transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-ink/5 sm:w-[46%] lg:w-[calc((100%-4.5rem)/4)]"
            >
              <span className="text-5xl font-bold text-brand/15 transition-colors duration-300 group-hover:text-brand/40">0{i + 1}</span>
              <h3 className="mt-6 text-xl font-bold">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.desc}</p>
            </li>
          ))}
        </ul>

        {/* แถบบอกตำแหน่งการเลื่อน */}
        <div aria-hidden className="mt-4 h-1 overflow-hidden rounded-full bg-ink/10">
          <div
            className="h-full w-1/3 rounded-full bg-ink transition-transform duration-150"
            style={{ transform: `translateX(${pos.ratio * 200}%)` }}
          />
        </div>
      </Container>
    </section>
  );
}
