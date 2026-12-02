import fs from "node:fs";
import path from "node:path";
import { works, type WorkItem } from "@/content/site";
import Portfolio from "./Portfolio";

const EXTS = ["jpg", "jpeg", "png", "webp"];

/**
 * ตรวจโฟลเดอร์ public/portfolio ฝั่งเซิร์ฟเวอร์: ถ้ามี work-N.(jpg|jpeg|png|webp) ให้ใช้เป็นรูปจริงของงานลำดับที่ N
 * (ป้าย "ภาพประกอบ" จะหายเอง) — ไม่ต้องแก้โค้ด แค่วางไฟล์
 */
export default function PortfolioSection() {
  const dir = path.join(process.cwd(), "public", "portfolio");
  const items: WorkItem[] = works.items.map((w, i) => {
    if (w.photo) return w;
    const ext = EXTS.find((e) => fs.existsSync(path.join(dir, `work-${i + 1}.${e}`)));
    if (!ext) return w;
    return {
      ...w,
      // TODO: ปรับ alt ให้บรรยายสิ่งที่เห็นในรูปจริง (ตอนนี้ใช้ชื่องานเป็นคำบรรยายกลาง)
      photo: { src: `/portfolio/work-${i + 1}.${ext}`, alt: `ภาพจากงาน: ${w.title}` },
    };
  });
  return <Portfolio items={items} />;
}
