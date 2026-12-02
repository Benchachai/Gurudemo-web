"use client";

import { useEffect, useRef, useState } from "react";
import { FadeImage } from "./motion";

type Slide = { src: string; position?: string; caption?: string };

/**
 * รูปพื้นหลังสลับวนไปเรื่อยๆ แบบเฟดไขว้ (crossfade) — ใช้ในแบนเนอร์ที่ไม่ต้องมีปุ่มควบคุม
 * วางในกล่องที่เป็น relative · หยุดชั่วคราวเมื่อโฟกัสปุ่มในแบนเนอร์ด้วยคีย์บอร์ด
 * (ไม่ปิดตาม prefers-reduced-motion เพราะเป็นแค่การเฟด ไม่มีการเคลื่อนที่ — Windows ที่ปิด
 *  "Animation effects" จะส่งค่านี้มา ทำให้รูปไม่เปลี่ยนเลย)
 */
export default function Slideshow({
  images,
  intervalMs = 4000,
  start = 0,
  sizes,
  className = "",
}: {
  images: Slide[];
  intervalMs?: number;
  start?: number;
  sizes: string;
  className?: string;
}) {
  const [index, setIndex] = useState(start % images.length);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // หยุดเมื่อผู้ใช้คีย์บอร์ดโฟกัสปุ่มในแบนเนอร์ (กล่องแม่) — ไม่หยุดตอน hover เพราะจะดูเหมือนรูปไม่เปลี่ยน
  useEffect(() => {
    const box = ref.current?.parentElement;
    if (!box) return;
    const on = () => setPaused(true);
    const off = () => setPaused(false);
    box.addEventListener("focusin", on);
    box.addEventListener("focusout", off);
    return () => {
      box.removeEventListener("focusin", on);
      box.removeEventListener("focusout", off);
    };
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % images.length), intervalMs);
    return () => clearInterval(id);
  }, [paused, images.length, intervalMs]);

  return (
    <div ref={ref} className="absolute inset-0">
      {images.map((img, i) => (
        <div
          key={img.src}
          aria-hidden
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${i === index ? "opacity-100" : "opacity-0"}`}
        >
          <FadeImage
            src={img.src}
            alt=""
            fill
            sizes={sizes}
            style={{ objectPosition: img.position }}
            className={`object-cover ${className}`}
          />
        </div>
      ))}
      {images[index].caption && (
        <p
          key={index}
          className="absolute right-4 top-4 z-10 max-w-[70%] text-xs font-light text-white/70 [text-shadow:0_1px_3px_rgb(0_0_0/0.5)] md:right-6 md:top-6 md:text-sm"
        >
          {images[index].caption}
        </p>
      )}
    </div>
  );
}
