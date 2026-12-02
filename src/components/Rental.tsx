import { rental } from "@/content/site";
import { Button, Container, SectionHeading, delay } from "./ui";
import { FadeImage } from "./motion";
import { CameraIcon, FirewallIcon, ServerIcon, SwitchIcon } from "./icons";

const icons = [ServerIcon, FirewallIcon, SwitchIcon, CameraIcon];

export default function Rental() {
  return (
    <section id="rental" className="py-20 md:py-28">
      <Container>
        <SectionHeading eyebrow={rental.eyebrow} title={rental.title} subtitle={rental.subtitle} />

        <div data-reveal="clip" className="skeleton-dark group relative mt-12 overflow-hidden rounded-[var(--radius-card)]">
          <FadeImage
            src="/images/image1.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover !opacity-60 transition-transform duration-[1.5s] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-night via-night/70 to-transparent" />
          <div data-reveal="fade" style={delay(600)} className="relative max-w-lg p-8 text-white md:p-16">
            <span className="relative inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-semibold">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-white/80" />
                <span className="relative inline-flex size-2 rounded-full bg-white" />
              </span>
              {rental.banner.badge}
            </span>
            <h3 className="mt-5 text-3xl font-bold md:text-5xl">{rental.banner.title}</h3>
            <p className="mt-4 text-slate-200">{rental.banner.desc}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#contact" variant="light">สอบถามราคาเช่า</Button>
            </div>
          </div>
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
          {rental.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <li
                key={item.title}
                data-reveal
                style={delay(200 + i * 80)}
                className="group rounded-[var(--radius-card)] bg-surface p-8 transition-[background-color,color,transform] duration-300 hover:-translate-y-1.5 hover:bg-ink hover:text-white active:scale-[0.98]"
              >
                <Icon width={32} height={32} className="text-brand transition-transform duration-300 group-hover:scale-110 group-hover:text-sky-300" />
                <p className="mt-8 text-xs font-semibold tracking-wide text-ink-soft group-hover:text-slate-400">เช่า</p>
                <h3 className="mt-1 text-lg font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft group-hover:text-slate-300">{item.desc}</p>
                {/* ปุ่มโผล่ตอน hover แบบการ์ดสินค้า Samsung (มือถือแสดงตลอด) */}
                <a
                  href="#contact"
                  className="mt-5 inline-flex rounded-full bg-ink px-4 py-1.5 text-xs font-semibold text-white transition-[opacity,transform,background-color] md:bg-white md:text-ink duration-300 ease-out md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
                >
                  สอบถามราคา
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
