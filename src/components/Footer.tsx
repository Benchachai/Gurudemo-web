"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { contact, footerColumns } from "@/content/site";
import { Container } from "./ui";
import { ChevronDown, FacebookIcon, InstagramIcon, ChatIcon } from "./icons";

export default function Footer() {
  const cols = useRef<HTMLDivElement>(null);

  // มือถือ/แท็บเล็ต: พับหัวข้อไว้ก่อน (กดเปิดได้) · จอใหญ่: เปิดค้าง (แสดงเป็นคอลัมน์ปกติ)
  useEffect(() => {
    if (window.matchMedia("(max-width: 1023px)").matches) {
      cols.current?.querySelectorAll("details").forEach((d) => (d.open = false));
    }
  }, []);

  return (
    <footer className="border-t border-line bg-surface">
      <Container className="py-14">
        <div ref={cols} data-reveal className="grid gap-10 lg:grid-cols-[1.3fr_repeat(3,1fr)_1.2fr]">
          <div>
            <Image src="/images/logo.png" alt="Guru IT Solution" width={364} height={138} className="h-12 w-auto" />
            <p className="mt-4 max-w-xs text-sm text-ink-soft">
              บริการไอทีแบบครบวงจรสำหรับองค์กร SME ดูแลด้วยทีมผู้เชี่ยวชาญประสบการณ์กว่า 20 ปี
            </p>
          </div>

          {footerColumns.map((col) => (
            <details key={col.title} className="group border-b border-line lg:border-0" open>
              <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-bold lg:pointer-events-none lg:py-0 [&::-webkit-details-marker]:hidden">
                {col.title}
                <ChevronDown className="transition-transform group-open:rotate-180 lg:hidden" />
              </summary>
              <ul className="space-y-3 pb-4 pt-1 text-sm text-ink-soft lg:pt-5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="hover:text-ink hover:underline">{l.label}</a>
                  </li>
                ))}
              </ul>
            </details>
          ))}

          <div className="text-sm">
            <p className="font-bold">ติดต่อ</p>
            <ul className="mt-5 space-y-3 text-ink-soft">
              <li><a href={contact.phoneHref} className="hover:text-ink">{contact.phone}</a></li>
              <li><a href={`mailto:${contact.email}`} className="break-all hover:text-ink">{contact.email}</a></li>
              <li>{contact.address}</li>
            </ul>
          </div>
        </div>
      </Container>

      <div className="border-t border-line">
        {/* pb เพิ่ม: เว้นที่ให้ไอคอนโซเชียลอยู่เหนือปุ่ม LINE/กลับขึ้นบนที่ลอยมุมขวาล่าง */}
        <Container className="flex flex-col items-center justify-between gap-4 pb-28 pt-6 text-xs text-ink-soft md:flex-row md:pb-24">
          <p>© {new Date().getFullYear()} Guru IT Solution Co., Ltd. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <a href={contact.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-full p-2 hover:bg-white hover:text-ink"><FacebookIcon width={18} height={18} /></a>
            <a href={contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full p-2 hover:bg-white hover:text-ink"><InstagramIcon width={18} height={18} /></a>
            <a href={contact.lineHref} target="_blank" rel="noopener noreferrer" aria-label="LINE" className="rounded-full p-2 hover:bg-white hover:text-ink"><ChatIcon width={18} height={18} /></a>
          </div>
        </Container>
      </div>
    </footer>
  );
}
