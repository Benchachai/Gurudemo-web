import { services } from "@/content/site";
import bannerImages from "@/content/banner.generated.json";
import { Button, Container, SectionHeading, delay } from "./ui";
import { FadeImage } from "./motion";
import Slideshow from "./Slideshow";
import { CheckIcon } from "./icons";

/**
 * โครงแบบ Samsung: แบนเนอร์ใหญ่ (รูปขยายออกก่อน → ข้อความจางตาม) + แถวการ์ด 4 ใบไล่เข้าจากซ้ายไปขวา
 * การ์ด: ชื่อ → รูป → รายละเอียด · ปุ่มโผล่ตอน hover
 */
export default function ServiceShowcase() {
  return (
    <section id="services" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="ความเชี่ยวชาญของเรา"
          title="บริการสนับสนุนด้านไอที"
          subtitle="ครอบคลุมทุกปัญหาไอทีในองค์กร เพื่อให้ธุรกิจและการทำงานของคุณดำเนินต่อไปได้อย่างราบรื่น"
        />

        <div
          data-reveal="clip"
          className="skeleton-dark group relative mt-12 flex min-h-[440px] overflow-hidden rounded-[var(--radius-card)] md:min-h-[540px]"
        >
          {/* รูปดึงจากโฟลเดอร์ Google Drive ด้วย `npm run sync:banner` (รันอัตโนมัติก่อน build) · ไม่โชว์ชื่อไฟล์บนรูป */}
          <Slideshow
            images={bannerImages.map(({ src }) => ({ src }))}
            start={0}
            intervalMs={4000}
            sizes="(min-width: 1440px) 1344px, 100vw"
            className="transition-transform duration-[1.6s] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-night/85 via-night/45 to-transparent" />
          <div data-reveal="fade" style={delay(700)} className="relative flex max-w-xl flex-col justify-center p-8 text-white md:p-16">
            <p className="text-sm font-semibold text-sky-200">One-Stop IT Service</p>
            <h3 className="mt-3 text-3xl font-bold leading-tight md:text-5xl">ดูแลทุกระบบไอที<br />ในที่เดียว</h3>
            <p className="mt-4 text-slate-200 md:text-lg">เครือข่าย ฮาร์ดแวร์ ซอฟต์แวร์ และ IoT โดยทีมผู้เชี่ยวชาญเฉพาะด้าน</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#contact" variant="light">ปรึกษาทีมงาน</Button>
              <Button href="#packages" variant="outline-light">ดูแพ็กเกจ</Button>
              <Button href="/portfolio" variant="outline-light">ชมผลงาน</Button>
            </div>
          </div>
        </div>

        {/* subgrid: ทุกการ์ดใช้แถวร่วมกัน 5 แถว (หัวข้อ/รูป/คำอธิบาย/รายการ/ปุ่ม) → ตรงแนวกันเสมอไม่ว่าข้อความยาวสั้นต่างกัน */}
        <ul className="mt-4 grid gap-x-4 sm:grid-cols-2 lg:grid-cols-4 md:mt-6 md:gap-x-6">
          {services.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              style={delay(i * 80)}
              className="group row-span-5 mb-4 md:mb-6 grid grid-rows-subgrid gap-y-0 rounded-[var(--radius-card)] bg-surface p-6 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl hover:shadow-ink/5"
            >
              <h3 className="flex items-center justify-center text-balance text-center text-lg font-bold leading-snug">{s.title}</h3>
              <div className="skeleton relative mt-5 aspect-[4/3] overflow-hidden rounded-2xl">
                <FadeImage
                  src={s.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 44vw, 90vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <p className="mt-5 text-sm leading-relaxed text-ink-soft">{s.desc}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {s.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <CheckIcon width={16} height={16} className="mt-0.5 shrink-0 text-brand" strokeWidth={2.5} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="flex items-end justify-center pt-6">
                <a
                  href="#contact"
                  className="rounded-full bg-ink px-6 py-2 text-xs font-semibold text-white transition-[opacity,transform,background-color] duration-300 ease-out hover:bg-brand active:scale-95 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100 md:focus-visible:translate-y-0 md:focus-visible:opacity-100"
                >
                  ปรึกษาทีมงาน
                </a>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
