"use client";

import Image, { type ImageProps } from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { contact } from "@/content/site";

/**
 * สังเกตทุก element ที่มี data-reveal แล้วเติมคลาส is-visible เมื่อเลื่อนมาถึง
 * ใส่ครั้งเดียวใน layout — section ต่างๆ แค่เพิ่ม attribute data-reveal (+ style --d สำหรับดีเลย์)
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const show = (el: Element) => el.classList.add("is-visible");
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal]").forEach(show);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            show(e.target);
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    const observeAll = () =>
      document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => io.observe(el));
    observeAll();
    // รองรับ element ที่ถูกเพิ่มทีหลัง (เช่นสลับแท็บ)
    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}

/** รูปที่ค่อยๆ fade-in เมื่อโหลดเสร็จ — ใช้คู่กับ wrapper ที่มีคลาส skeleton */
export function FadeImage({ className = "", onLoad, alt, ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <Image
      {...props}
      alt={alt}
      ref={(img) => {
        if (img?.complete && img.naturalWidth > 0 && !loaded) setLoaded(true);
      }}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      className={`${className} transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
    />
  );
}

/** นับตัวเลขขึ้นเมื่อเลื่อนมาเห็น เช่น "20+" → 0…20+ (ข้อความที่ไม่ขึ้นต้นด้วยตัวเลขแสดงตรงๆ) */
export function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const [n, setN] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!match || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - start) / duration, 1);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, duration]);

  if (!match) return <span>{value}</span>;
  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {suffix}
    </span>
  );
}

/** ตัวควบคุมการเลื่อนแบบมีแรงเฉื่อย (ตั้งค่าโดย SmoothScroll) — ให้ปุ่มกลับขึ้นบนใช้ร่วมกันได้ */
let smoothApi: { scrollTo: (y: number) => void } | null = null;

/**
 * เลื่อนหน้าแบบมีแรงเฉื่อย (inertia) สำหรับเมาส์/ทัชแพดบนคอม:
 * ล้อเมาส์ปรับ "ตำแหน่งเป้าหมาย" แล้วหน้าค่อยๆ ไหลเข้าหาแบบเอ็กซ์โปเนนเชียล (ผูกกับเวลา ไม่ผูกกับ fps)
 * - มือถือ/จอสัมผัส/ผู้ใช้ตั้งลดการเคลื่อนไหว → ไม่ทำงาน ใช้การเลื่อนของเบราว์เซอร์ตามปกติ
 * - ปล่อยผ่านเมื่อเลื่อนใน element ที่เลื่อนเองได้ หรือกำลังซูม (Ctrl+ล้อ)
 * - ลิงก์ #anchor, แป้นพิมพ์ และการลากแถบเลื่อน ยังใช้ได้และซิงก์ตำแหน่งให้
 */
export function SmoothScroll() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    root.classList.add("smooth-scroll");

    let target = window.scrollY;
    let current = target;
    let running = false;
    let raf = 0;
    let last = 0;
    const SMOOTH_MS = 140; // ยิ่งมากยิ่งไหลนาน/นุ่ม

    const limit = () => Math.max(root.scrollHeight - window.innerHeight, 0);
    const clamp = (v: number) => Math.min(Math.max(v, 0), limit());

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      const diff = target - current;
      current += diff * (1 - Math.exp(-dt / SMOOTH_MS));
      if (Math.abs(target - current) < 0.4) {
        current = target;
        running = false;
      }
      window.scrollTo({ top: current, behavior: "instant" });
      if (running) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const canScrollInside = (el: HTMLElement | null) => {
      for (; el && el !== document.body && el !== root; el = el.parentElement) {
        const oy = getComputedStyle(el).overflowY;
        if ((oy === "auto" || oy === "scroll") && el.scrollHeight > el.clientHeight) return true;
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // เลื่อนแนวนอน ปล่อยผ่าน
      if (canScrollInside(e.target as HTMLElement)) return;
      e.preventDefault();
      if (!running) target = current = window.scrollY;
      const unit = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1;
      target = clamp(target + e.deltaY * unit);
      start();
    };

    // ซิงก์ตำแหน่งเมื่อเลื่อนด้วยวิธีอื่น (แป้นพิมพ์ ลากแถบเลื่อน)
    const onScroll = () => {
      if (!running) target = current = window.scrollY;
    };

    const goTo = (y: number) => {
      if (!running) current = window.scrollY;
      target = clamp(y);
      start();
    };
    smoothApi = { scrollTo: goTo };

    // ลิงก์ #anchor เลื่อนแบบไหลนุ่ม พร้อมเว้นระยะใต้เมนู
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as HTMLElement).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      const el = id ? document.getElementById(id) : null;
      if (id && !el) return;
      e.preventDefault();
      goTo(el ? el.getBoundingClientRect().top + window.scrollY - 72 : 0);
      history.replaceState(null, "", id ? `#${id}` : window.location.pathname);
    };

    const onResize = () => {
      target = clamp(target);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf);
      smoothApi = null;
      root.classList.remove("smooth-scroll");
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}

/** ปุ่มกลับขึ้นด้านบนแบบลอย — โผล่หลังเลื่อนลงไประยะหนึ่ง */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      onClick={() => (smoothApi ? smoothApi.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }))}
      aria-label="กลับขึ้นด้านบน"
      tabIndex={show ? 0 : -1}
      className={`fixed right-5 z-40 grid size-12 place-items-center rounded-full bg-ink text-white shadow-lg transition-[opacity,transform,background-color] duration-300 ease-out hover:bg-brand active:scale-90 md:right-8 md:bottom-[6.25rem] bottom-[5.25rem] ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}

/** ปุ่ม LINE ลอยมุมขวาล่าง (แบบปุ่มแชทของ Samsung) — โผล่หลังโหลด 1.5 วิ พร้อมวงคลื่นเรียกความสนใจ */
export function FloatingLine() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 1500);
    return () => clearTimeout(t);
  }, []);
  return (
    <a
      href={contact.lineHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="แชทกับเราทาง LINE"
      className={`fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full bg-[#06C755] text-white shadow-lg transition-[opacity,transform] duration-500 ease-out hover:scale-110 active:scale-90 md:bottom-8 md:right-8 md:size-14 ${
        show ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-6 scale-75 opacity-0"
      }`}
    >
      <span aria-hidden className="line-ping absolute inset-0 rounded-full bg-[#06C755]/40" />
      <svg className="relative" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.6 9.6 0 0 1-3.4-.6L3 21l1.6-4.3A8 8 0 0 1 3 11.5 8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5z" />
      </svg>
    </a>
  );
}
