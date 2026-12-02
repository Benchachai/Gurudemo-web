import { about } from "@/content/site";
import { Button, Container, SectionHeading, delay } from "./ui";
import { CountUp, FadeImage } from "./motion";
import { CheckIcon, ChevronDown } from "./icons";

export default function WhyUs() {
  return (
    <section id="about" className="overflow-hidden py-20 md:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div data-reveal="clip" className="skeleton group relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] lg:aspect-[5/6]">
          <FadeImage
            src="/portfolio/work-3.jpg"
            alt="เจ้าหน้าที่ Guru IT ในเสื้อโปโลสีน้ำเงินยืนข้างกล่องกล้องวงจรปิด Hikvision และเราเตอร์ TP-Link ที่ส่งมอบให้ลูกค้าในร้านอาหาร"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[78%_center] transition-transform duration-[1.2s] ease-out group-hover:scale-105"
          />
          <div
            data-reveal
            style={delay(350)}
            className="absolute inset-x-4 bottom-4 grid grid-cols-3 gap-2 rounded-2xl bg-white/90 p-4 backdrop-blur md:inset-x-6 md:bottom-6"
          >
            {about.stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-lg font-bold text-brand md:text-2xl">
                  <CountUp value={s.value} />
                </p>
                <p className="text-xs text-ink-soft md:text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionHeading align="left" eyebrow={about.eyebrow} title={about.title} />
          <p data-reveal style={delay(160)} className="mt-6 text-ink-soft">
            {about.intro}
          </p>
          <ul className="mt-8 space-y-4">
            {about.strengths.map((s, i) => (
              <li key={s.title} data-reveal="right" style={delay(160 + i * 60)} className="flex gap-3">
                <CheckIcon className="mt-1 shrink-0 text-brand" strokeWidth={2.5} />
                <span>
                  <strong className="font-semibold">{s.title}</strong>
                  <span className="text-ink-soft"> — {s.desc}</span>
                </span>
              </li>
            ))}
          </ul>
          <blockquote data-reveal style={delay(250)} className="mt-10 border-l-4 border-accent pl-5 text-lg font-medium">
            {about.motto}
          </blockquote>
          <div data-reveal style={delay(300)} className="mt-10">
            <Button href="#contact">ปรึกษาทีมงาน</Button>
          </div>
        </div>
      </Container>
      <div className="mt-10 flex justify-center px-4">
        <a
          href="#cloud"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-sm font-medium text-ink-soft shadow-sm transition hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          aria-label="เลื่อนลงเพื่อดูบริการ Cloud และอุปกรณ์เพิ่มเติม"
        >
          <span>เลื่อนลงเพื่อดูบริการและอุปกรณ์เพิ่มเติม</span>
          <ChevronDown className="text-brand" />
        </a>
      </div>
    </section>
  );
}
