"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { works, type WorkItem } from "@/content/site";
import { Container, SectionHeading } from "./ui";
import { ChevronLeft, ChevronRight, FacebookIcon } from "./icons";

/**
 * ผลงานจากหน้างาน — สไลด์การ์ดจากโพสต์ Facebook (ลิงก์ไปโพสต์ต้นฉบับ ไม่ดึงรูปจาก Facebook)
 * เลื่อนได้ 4 แบบ: ปัดนิ้ว (มือถือ) · ลากด้วยเมาส์ · ปุ่มลูกศร · จุดบอกตำแหน่ง/คีย์บอร์ด (← →)
 * มีลูกศร + จุด + การ์ดถัดไปโผล่ขอบ เป็นคำใบ้ว่ายังมีงานให้เลื่อนดู
 */
export default function Portfolio({ items = works.items }: { items?: WorkItem[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ x: 0, left: 0, moved: false, active: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft > max - 4 });
    const n = el.children.length;
    setIndex(max > 0 ? Math.round((el.scrollLeft / max) * (n - 1)) : 0);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const step = () => {
    const el = track.current;
    if (!el || el.children.length < 2) return 0;
    return (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
  };
  const go = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * step(), behavior: "smooth" });
  const goTo = (i: number) => {
    const el = track.current;
    const child = el?.children[i] as HTMLElement | undefined;
    if (!el || !child) return;
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    el.scrollTo({ left: child.offsetLeft - pad, behavior: "smooth" });
  };

  // ลากด้วยเมาส์ (เฉพาะเมาส์ — ทัชใช้การปัดของเบราว์เซอร์)
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = track.current!;
    drag.current = { x: e.clientX, left: el.scrollLeft, moved: false, active: true };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      setDragging(true);
      track.current?.setPointerCapture(e.pointerId);
    }
    if (d.moved && track.current) track.current.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    drag.current.active = false;
    if (drag.current.moved) {
      setDragging(false);
      // ให้ลิงก์ไม่ถูกคลิกหลังลากเสร็จ
      setTimeout(() => (drag.current.moved = false), 0);
    }
  };

  const arrow =
    "rounded-full border border-ink/20 bg-white p-3 transition-[border-color,transform,opacity] duration-200 ease-out hover:border-ink active:scale-90 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-ink/20";

  return (
    <section id="portfolio" className="bg-surface py-20 md:py-28">
      <Container>
        <SectionHeading eyebrow={works.eyebrow} title={works.title} subtitle={works.subtitle} />

        <div
          data-reveal
          role="region"
          aria-roledescription="carousel"
          aria-label="ผลงานจากหน้างาน"
          className="mt-12"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
        >
          <ul
            ref={track}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onClickCapture={(e) => {
              if (drag.current.moved) e.preventDefault();
            }}
            className={`no-scrollbar relative -mx-4 flex scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 pt-1 md:mx-0 md:scroll-px-0 md:gap-6 md:px-0 ${
              dragging ? "cursor-grabbing select-none" : "cursor-grab snap-x snap-mandatory"
            }`}
          >
            {items.map((w, i) => {
              const img = w.photo ?? w.fallback;
              return (
                <li
                  key={w.href}
                  aria-roledescription="slide"
                  aria-label={`${i + 1} จาก ${items.length}`}
                  className="flex w-[86%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
                >
                  <article className="group relative flex w-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white transition-[box-shadow] duration-300 ease-out hover:shadow-xl hover:shadow-ink/5">
                    <div className="skeleton relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        draggable={false}
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 86vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        style={w.photo?.position ? { objectPosition: w.photo.position } : undefined}
                      />
                      <span
                        aria-hidden
                        className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white/90 text-ink opacity-0 shadow-sm backdrop-blur transition-[opacity,transform] duration-300 ease-out md:translate-y-1 md:group-hover:translate-y-0 md:group-hover:opacity-100 max-md:opacity-100"
                      >
                        <FacebookIcon width={18} height={18} />
                      </span>
                      {!w.photo && (
                        <span className="absolute left-3 top-3 rounded-full bg-ink/75 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                          {works.illustration}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-6 md:p-7">
                      <time dateTime={w.iso} className="text-sm font-medium text-brand">
                        {w.date}
                      </time>
                      <h3 className="mt-2 text-balance text-lg font-bold leading-snug">
                        {/* ลิงก์ยืดเต็มการ์ด (after:absolute inset-0) → กดตรงไหนของการ์ดก็เปิดโพสต์ต้นฉบับ */}
                        <a
                          href={w.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          draggable={false}
                          className="after:absolute after:inset-0 after:z-10 after:rounded-[var(--radius-card)] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-brand"
                        >
                          {w.title}
                          <span className="sr-only"> — {works.cta} (เปิดแท็บใหม่)</span>
                        </a>
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-soft">{w.desc}</p>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>

          {/* ตัวควบคุม: ลูกศร + จุดบอกตำแหน่ง (คำใบ้ว่ายังมีให้เลื่อน) */}
          <div className="mt-6 flex items-center justify-center gap-5">
            <button onClick={() => go(-1)} disabled={edge.start} aria-label="ผลงานก่อนหน้า" className={arrow}>
              <ChevronLeft />
            </button>
            <div className="flex items-center gap-2" role="group" aria-label="เลือกผลงาน">
              {items.map((w, i) => (
                <button
                  key={w.href}
                  onClick={() => goTo(i)}
                  aria-label={`ไปผลงานที่ ${i + 1}: ${w.title}`}
                  aria-current={i === index}
                  className="group px-1.5 py-3"
                >
                  <span className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 ease-out ${i === index ? "w-8 bg-ink" : "w-3 bg-ink/25 group-hover:bg-ink/50"}`} />
                </button>
              ))}
            </div>
            <button onClick={() => go(1)} disabled={edge.end} aria-label="ผลงานถัดไป" className={arrow}>
              <ChevronRight />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
