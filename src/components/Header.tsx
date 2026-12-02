"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cloud, contact, nav, packages, promo, rental, services } from "@/content/site";
import { ChatIcon, ChevronRight, CloseIcon, PhoneIcon } from "./icons";

type MegaItem = { label: string; sub?: string; image?: string };
type Mega = { title: string; cta: string; items: MegaItem[] };

/** เนื้อหา mega menu ของแต่ละเมนู (เมนูที่ไม่อยู่ในนี้ = ลิงก์ธรรมดา) */
const mega: Record<string, Mega> = {
  "#services": {
    title: "บริการไอที",
    cta: "ดูบริการทั้งหมด",
    items: services.map((s) => ({ label: s.title, sub: s.tab, image: s.image })),
  },
  "#cloud": {
    title: "Cloud Solution",
    cta: "ดู Cloud ทั้งหมด",
    items: cloud.items.map((i) => ({ label: i.title, sub: i.desc })),
  },
  "#rental": {
    title: "เช่าอุปกรณ์ IT",
    cta: "ดูอุปกรณ์ทั้งหมด",
    items: rental.items.map((i) => ({ label: i.title, sub: i.desc })),
  },
  "#packages": {
    title: "แพ็กเกจรายเดือน",
    cta: "เปรียบเทียบแพ็กเกจ",
    items: packages.plans.map((p) => ({ label: p.name, sub: p.features[0] })),
  },
};

export default function Header() {
  const [promoOpen, setPromoOpen] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState<string | null>(null); // mega menu ที่เปิดอยู่
  const [last, setLast] = useState("#services"); // เก็บเนื้อหาล่าสุดไว้ให้ตอนปิดไม่กระพริบ
  const progress = useRef<HTMLDivElement>(null);

  // โปร่งใสทับรูป Hero ตอนอยู่บนสุด → พื้นขาวเมื่อเลื่อน / เปิดเมนู
  const solid = scrolled || open !== null || menuOpen;

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 500);
        lastY = y;
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setOpen(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const show = (href: string) => {
    if (mega[href]) {
      setOpen(href);
      setLast(href);
    } else setOpen(null);
  };

  const iconBtn = `rounded-full p-2.5 transition active:scale-90 ${solid ? "hover:bg-surface" : "hover:bg-white/15"}`;
  const panel = mega[last];

  return (
    <>
      {/* ฉากหลังมืดลงตอนเปิด mega menu (เหมือน Samsung) */}
      <div
        aria-hidden
        onClick={() => setOpen(null)}
        className={`fixed inset-0 z-40 bg-ink/50 backdrop-blur-[3px] transition-opacity duration-300 ease-out ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />

      <div
        onMouseLeave={() => setOpen(null)}
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out ${
          hidden && !menuOpen && !open ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className={`grid bg-ink text-white transition-[grid-template-rows] duration-500 ${promoOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`} aria-hidden={!promoOpen}>
          <div className="overflow-hidden">
            <div className="relative px-10 py-2.5 text-center text-xs md:text-sm">
              <a href="#packages" tabIndex={promoOpen ? 0 : -1} className="inline-block py-1.5 hover:underline">
                {promo} <span className="font-semibold underline underline-offset-2">ดูแพ็กเกจ</span>
              </a>
              <button
                onClick={() => setPromoOpen(false)}
                tabIndex={promoOpen ? 0 : -1}
                aria-label="ปิดแถบโปรโมชัน"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 transition-transform hover:bg-white/15 active:scale-90"
              >
                <CloseIcon width={16} height={16} />
              </button>
            </div>
          </div>
        </div>

        <header className={`relative isolate transition-colors duration-300 ${solid ? "text-ink" : "text-white"}`}>
          {/* พื้นหลัง 2 ชั้น: ไล่เฉดดำบางๆ (ตอนโปร่งใส) ↔ พื้นขาว (ตอน solid) */}
          <div aria-hidden className={`absolute inset-0 -z-10 bg-gradient-to-b from-black/45 to-transparent transition-opacity duration-300 ${solid ? "opacity-0" : "opacity-100"}`} />
          <div aria-hidden className={`absolute inset-0 -z-10 border-b border-line bg-white/95 backdrop-blur-md transition-opacity duration-300 ${solid ? "opacity-100" : "opacity-0"} ${scrolled && !open ? "shadow-[0_6px_24px_-12px_rgb(11_13_18/0.25)]" : ""}`} />

          <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-4 md:h-[4.5rem] md:px-8 lg:px-12">
            <a href="#top" className="shrink-0 transition-transform active:scale-95" aria-label="Guru IT Solution หน้าแรก">
              <Image
                src="/images/logo.png"
                alt="Guru IT Solution"
                width={364}
                height={138}
                priority
                className={`h-9 w-auto transition-[filter] duration-300 md:h-11 ${solid ? "" : "brightness-0 invert"}`}
              />
            </a>

            <nav aria-label="เมนูหลัก" className="hidden lg:block">
              <ul className="flex items-center gap-8">
                {nav.map((item) => (
                  <li key={item.href} onMouseEnter={() => show(item.href)} onFocus={() => show(item.href)}>
                    <a
                      href={item.href}
                      className="relative py-2 text-[15px] font-medium after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 aria-expanded:after:scale-x-100"
                      aria-expanded={open === item.href}
                      aria-haspopup={mega[item.href] ? "true" : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-1 md:gap-2">
              <a href={contact.phoneHref} aria-label={`โทร ${contact.phone}`} className={iconBtn}>
                <PhoneIcon />
              </a>
              <a href={contact.lineHref} target="_blank" rel="noopener noreferrer" aria-label="แชท LINE" className={iconBtn}>
                <ChatIcon />
              </a>
              <a
                href="#contact"
                className={`ml-2 hidden rounded-full px-5 py-2.5 text-sm font-semibold transition active:scale-95 md:inline-flex ${
                  solid ? "bg-ink text-white hover:bg-brand" : "bg-white text-ink hover:bg-white/85"
                }`}
              >
                แจ้งปัญหาไอที
              </a>
              <button
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "ปิดเมนู" : "เปิดเมนู"}
                className={`relative grid size-10 place-items-center rounded-full transition active:scale-90 lg:hidden ${solid ? "hover:bg-surface" : "hover:bg-white/15"}`}
              >
                <span aria-hidden className="relative block h-3.5 w-5">
                  <span className={`absolute left-0 top-0 h-0.5 w-5 rounded bg-current transition-transform duration-300 ${menuOpen ? "translate-y-[6px] rotate-45" : ""}`} />
                  <span className={`absolute left-0 top-[6px] h-0.5 w-5 rounded bg-current transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`} />
                  <span className={`absolute left-0 top-3 h-0.5 w-5 rounded bg-current transition-transform duration-300 ${menuOpen ? "-translate-y-[6px] -rotate-45" : ""}`} />
                </span>
              </button>
            </div>
          </div>

          {/* ===== Mega menu (คอม): แผงขาวเลื่อนลงจากเมนู แล้วรายการไล่ขึ้นทีละใบ ===== */}
          <div
            inert={!open}
            aria-hidden={!open}
            className={`absolute inset-x-0 top-full hidden bg-white text-ink shadow-2xl transition-[clip-path,opacity] duration-[280ms] ease-out lg:block ${
              open ? "opacity-100 [clip-path:inset(0_0_0_0)]" : "pointer-events-none opacity-0 [clip-path:inset(0_0_100%_0)]"
            }`}
          >
            <div>
              <div className="mx-auto grid max-w-[1440px] grid-cols-[240px_1fr] gap-12 px-12 py-10">
                <div key={`h-${last}-${open}`} className={open ? "animate-fade-up" : "opacity-0"}>
                  <p className="text-sm font-semibold text-brand">ไฮไลต์</p>
                  <p className="mt-2 text-2xl font-bold">{panel.title}</p>
                  <a href={last} onClick={() => setOpen(null)} className="group mt-6 inline-flex items-center gap-1 text-sm font-semibold">
                    {panel.cta}
                    <ChevronRight width={16} height={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
                <ul className="grid grid-cols-4 gap-6">
                  {panel.items.map((it, i) => (
                    <li
                      key={`${last}-${i}-${open}`}
                      style={{ animationDelay: `${60 + i * 60}ms` }}
                      className={open ? "animate-fade-up" : "opacity-0"}
                    >
                      <a href={last} onClick={() => setOpen(null)} className="group block">
                        {it.image && (
                          <span className="relative mb-3 block aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
                            <Image src={it.image} alt="" fill sizes="240px" className="object-cover transition-transform duration-300 ease-out group-hover:scale-105" />
                          </span>
                        )}
                        <span className="block font-semibold transition-colors group-hover:text-brand">{it.label}</span>
                        {it.sub && <span className="mt-1 line-clamp-2 block text-sm text-ink-soft">{it.sub}</span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* เมนูมือถือ */}
          <div id="mobile-menu" className={`grid bg-white text-ink transition-[grid-template-rows] duration-500 ease-out lg:hidden ${menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
            <nav aria-label="เมนูมือถือ" inert={!menuOpen} className="overflow-hidden">
              <ul className="border-t border-line px-4 py-2">
                {nav.map((item, i) => (
                  <li
                    key={item.href}
                    style={{ transitionDelay: menuOpen ? `${80 + i * 45}ms` : "0ms" }}
                    className={`transition-[opacity,transform] duration-300 ${menuOpen ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0"}`}
                  >
                    <a href={item.href} onClick={() => setMenuOpen(false)} className="flex items-center justify-between border-b border-line py-4 text-base font-medium active:text-brand">
                      {item.label}
                      <span aria-hidden className="text-ink-soft">›</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="px-4 pb-5">
                <a href="#contact" onClick={() => setMenuOpen(false)} className="block rounded-full bg-ink py-3 text-center font-semibold text-white transition active:scale-[0.98]">
                  แจ้งปัญหาไอที
                </a>
              </div>
            </nav>
          </div>

          <div aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden">
            <div ref={progress} className={`h-full origin-left scale-x-0 bg-gradient-to-r from-brand to-accent transition-opacity ${scrolled ? "opacity-100" : "opacity-0"}`} />
          </div>
        </header>
      </div>
    </>
  );
}
