// ดึงรูปแบนเนอร์และชื่อไฟล์จากโฟลเดอร์ Google Drive (ตั้งเป็น "ทุกคนที่มีลิงก์ดูได้")
// ใช้: npm run sync:banner  → เขียนรูปลง public/banner/drive/ และ src/content/banner.generated.json
// caption = ชื่อไฟล์ใน Drive ตัดนามสกุลออก · ถ้าดึงไม่สำเร็จจะคงไฟล์เดิมไว้ ไม่ทำให้ build พัง
import { mkdir, writeFile, readdir, rm } from "node:fs/promises";
import path from "node:path";

const FOLDER_ID = process.env.BANNER_DRIVE_FOLDER ?? "14o-bUEgGsmEDKdLoXngf5j02Ifww1zEX";
const outDir = path.resolve("public/banner/drive");
const jsonPath = path.resolve("src/content/banner.generated.json");

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

async function main() {
  const res = await fetch(`https://drive.google.com/embeddedfolderview?id=${FOLDER_ID}`);
  if (!res.ok) throw new Error(`โหลดรายการโฟลเดอร์ไม่ได้ (${res.status})`);
  const html = await res.text();

  const files = [...html.matchAll(/id="entry-([\w-]+)"[\s\S]*?flip-entry-title">([^<]*)</g)].map((m) => ({
    id: m[1],
    name: decode(m[2]),
  }));
  const images = files.filter((f) => /\.(jpe?g|png|webp)$/i.test(f.name));
  if (!images.length) throw new Error("ไม่พบไฟล์รูปในโฟลเดอร์");
  images.sort((a, b) => a.name.localeCompare(b.name, "th", { numeric: true }));

  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });

  const slides = [];
  for (const f of images) {
    const r = await fetch(`https://drive.google.com/uc?export=download&id=${f.id}`);
    if (!r.ok || !(r.headers.get("content-type") ?? "").startsWith("image/")) throw new Error(`โหลด ${f.name} ไม่ได้`);
    const ext = path.extname(f.name).toLowerCase();
    await writeFile(path.join(outDir, `${f.id}${ext}`), Buffer.from(await r.arrayBuffer()));
    slides.push({ src: `/banner/drive/${f.id}${ext}`, caption: f.name.replace(/\.[^.]+$/, "") });
  }
  await writeFile(jsonPath, JSON.stringify(slides, null, 2) + "\n");
  console.log(`ดึงรูปจาก Drive ${slides.length} รูป:`, slides.map((s) => s.caption).join(", "));
}

main().catch((e) => {
  console.error("sync:banner ล้มเหลว —", e.message);
  process.exitCode = 1;
});
