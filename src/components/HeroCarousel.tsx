"use client";

import { useEffect, useRef, useState } from "react";
import { hero } from "@/content/site";
import { Button } from "./ui";
import { FadeImage } from "./motion";
import { ChevronLeft, ChevronRight, PauseIcon, PlayIcon } from "./icons";

const { images, intervalMs } = hero;
const count = images.length;

/** สุ่มรูปถัดไป โดยไม่ซ้ำกับรูปปัจจุบัน */
function randomOther(current: number) {
  let n = current;
  while (n === current) n = Math.floor(Math.random() * count);
  return n;
}

/**
 * Hero: ข้อความคงที่ · รูปพื้นหลังสุ่มสลับทุก 3 วินาทีแบบเฟดไขว้ (crossfade) + ซูมช้าๆ
 * ปุ่มลูกศร/จุด = เลือกรูปเอง · ปุ่มหยุด = หยุดสุ่มอัตโนมัติ · ปัดซ้าย/ขวาบนมือถือ
 */
export default function HeroCarousel() {
  const [index, setIndex] = useState(0); // เริ่มที่รูปแรกเสมอ (กัน hydration mismatch) แล้วค่อยสุ่ม
  const [playing, setPlaying] = useState(true);
  const touchX = useRef<number | null>(null);

  const go = (n: number) => setIndex((n + count) % count);

  // ไม่หยุดอัตโนมัติตาม prefers-reduced-motion: Windows ที่ปิด "Animation effects" ส่งค่านี้มา
  // ทำให้รูปไม่สลับเลย — การสลับเป็นแค่การเฟด และผู้ใช้กดปุ่มหยุดเองได้

  // ตั้งเวลาใหม่ทุกครั้งที่รูปเปลี่ยน (กดเลือกเองแล้วนับ 3 วินาทีใหม่)
  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => setIndex((i) => randomOther(i)), intervalMs);
    return () => clearTimeout(id);
  }, [playing, index]);

  return (
    <section
      id="top"
      aria-label="บริการไอทีแบบครบวงจร"
      className="group/hero skeleton-dark relative h-[100svh] max-h-[960px] min-h-[600px] touch-pan-y overflow-hidden"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      {/* รูปพื้นหลังทั้งหมดซ้อนกัน แล้วสลับ opacity (โหลดล่วงหน้าทุกรูป จึงไม่กระตุกตอนเปลี่ยน) */}
      {images.map((img, i) => {
        const active = i === index;
        return (
          <div
            key={img.src}
            aria-hidden
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${active ? "z-10 opacity-100" : "opacity-0"}`}
          >
            <FadeImage
              src={img.src}
              alt=""
              fill
              priority
              quality={90}
              sizes="100vw"
              style={{ objectPosition: img.position }}
              className={`object-cover transition-transform duration-[4500ms] ease-out ${active ? "scale-[1.04]" : "scale-100"}`}
            />
          </div>
        );
      })}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-night/85 via-night/25 to-night/5" />

      {/* ข้อความคงที่ */}
      <div className="relative z-20 mx-auto flex h-full max-w-[1440px] items-end px-4 pb-28 pt-24 md:px-8 md:pb-32 lg:px-12">
        <div className="hero-in max-w-xl text-white">
          <p className="mb-4 inline-block rounded-full border border-white/30 px-3 py-1 text-xs font-medium tracking-wide text-sky-200 backdrop-blur-sm md:text-sm">
            {hero.eyebrow}
          </p>
          <h1 className="whitespace-pre-line text-4xl font-bold leading-[1.15] md:text-6xl">{hero.title}</h1>
          {/* จอกว้าง: ไม่ตัดบรรทัด (ยื่นเกิน max-w-xl ของกล่องได้) · มือถือ/แท็บเล็ต: ตัดบรรทัดตามปกติเพื่อไม่ให้ล้นจอ */}
          <p className="mt-5 text-base text-slate-200 md:text-lg lg:w-max lg:whitespace-nowrap lg:text-xl">{hero.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={hero.primary.href} variant="light">{hero.primary.label}</Button>
            <Button href={hero.secondary.href} variant="outline-light">{hero.secondary.label}</Button>
          </div>
        </div>
      </div>

      {/* ลูกศร (คอมเท่านั้น โผล่เมื่อ hover) */}
      <button
        onClick={() => go(index - 1)}
        aria-label="รูปก่อนหน้า"
        className="absolute left-4 top-1/2 z-30 hidden -translate-y-1/2 rounded-full border border-white/30 p-3 text-white opacity-0 backdrop-blur transition hover:bg-white/15 group-hover/hero:opacity-100 focus-visible:opacity-100 md:block"
      >
        <ChevronLeft />
      </button>
      <button
        onClick={() => go(index + 1)}
        aria-label="รูปถัดไป"
        className="absolute right-4 top-1/2 z-30 hidden -translate-y-1/2 rounded-full border border-white/30 p-3 text-white opacity-0 backdrop-blur transition hover:bg-white/15 group-hover/hero:opacity-100 focus-visible:opacity-100 md:block"
      >
        <ChevronRight />
      </button>

      {/* จุดบอกรูป — แถบของรูปปัจจุบันวิ่งเต็มตามเวลา 3 วินาที */}
      <div className="absolute inset-x-0 bottom-8 z-30 flex items-center justify-center gap-3">
        {images.map((img, i) => (
          <button key={img.src} onClick={() => go(i)} aria-label={`แสดงรูปที่ ${i + 1}`} aria-current={i === index} className="group px-1 py-3">
            <span className={`relative block h-1 overflow-hidden rounded-full bg-white/35 transition-[width,background-color] duration-300 ease-out ${i === index ? "w-12" : "w-5 group-hover:bg-white/60"}`}>
              {i === index && (
                <span
                  key={`${index}-${playing}`}
                  className={`absolute inset-0 origin-left rounded-full bg-white ${playing ? "animate-progress" : ""}`}
                  style={{ animationDuration: `${intervalMs}ms` }}
                />
              )}
            </span>
          </button>
        ))}
        <button
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "หยุดสลับรูปอัตโนมัติ" : "เล่นสลับรูปอัตโนมัติ"}
          className="ml-2 rounded-full border border-white/40 p-2 text-white transition hover:bg-white/15 active:scale-90"
        >
          {playing ? <PauseIcon width={14} height={14} /> : <PlayIcon width={14} height={14} />}
        </button>
      </div>
    </section>
  );
}
