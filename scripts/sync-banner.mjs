// ดึงรูปจากโฟลเดอร์ Google Drive "Guru image web" (ตั้งเป็น "ทุกคนที่มีลิงก์ดูได้")
//   โฟลเดอร์ย่อย Banner → สไลด์บนสุดของหน้าแรก (public/banner/hero/ + src/content/hero.generated.json)
//   โฟลเดอร์ย่อย Image  → แบนเนอร์ในส่วนบริการ (public/banner/drive/ + src/content/banner.generated.json)
// ใช้: npm run sync:banner · เรียงตามชื่อไฟล์ · ถ้าดึงไม่สำเร็จจะคงไฟล์เดิมไว้ ไม่ทำให้ build พัง
import { mkdir, writeFile, rm } from "node:fs/promises";
import path from "node:path";

const SETS = [
  { folder: "11WQq05nZO7OOzVqvatF6oJhe6i2tdNP7", dir: "hero", json: "hero.generated.json" },
  { folder: "1agM8U6eWwecwq5BqiBuKlTw5WEhlRtRj", dir: "drive", json: "banner.generated.json" },
];

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

async function sync({ folder, dir, json }) {
  const res = await fetch(`https://drive.google.com/embeddedfolderview?id=${folder}`);
  if (!res.ok) throw new Error(`โหลดรายการโฟลเดอร์ไม่ได้ (${res.status})`);
  const html = await res.text();

  const files = [...html.matchAll(/id="entry-([\w-]+)"[\s\S]*?flip-entry-title">([^<]*)</g)].map((m) => ({
    id: m[1],
    name: decode(m[2]),
  }));
  const images = files.filter((f) => /\.(jpe?g|png|webp)$/i.test(f.name));
  if (!images.length) throw new Error(`ไม่พบไฟล์รูปในโฟลเดอร์ของ ${dir}`);
  images.sort((a, b) => a.name.localeCompare(b.name, "th", { numeric: true }));

  // โหลดให้ครบทุกรูปก่อน แล้วค่อยแทนที่ของเดิม
  const downloads = [];
  for (const f of images) {
    const r = await fetch(`https://drive.google.com/uc?export=download&id=${f.id}`);
    if (!r.ok || !(r.headers.get("content-type") ?? "").startsWith("image/")) throw new Error(`โหลด ${f.name} ไม่ได้`);
    downloads.push({ file: `${f.id}${path.extname(f.name).toLowerCase()}`, name: f.name, data: Buffer.from(await r.arrayBuffer()) });
  }

  const outDir = path.resolve("public/banner", dir);
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });
  for (const d of downloads) await writeFile(path.join(outDir, d.file), d.data);

  const slides = downloads.map((d) => ({ src: `/banner/${dir}/${d.file}`, caption: d.name.replace(/\.[^.]+$/, "") }));
  await writeFile(path.resolve("src/content", json), JSON.stringify(slides, null, 2) + "\n");
  console.log(`ดึงรูป ${dir} ${slides.length} รูป:`, slides.map((s) => s.caption).join(", "));
}

async function main() {
  for (const set of SETS) await sync(set);
}

main().catch((e) => {
  console.error("sync:banner ล้มเหลว —", e.message);
  process.exitCode = 1;
});
