import { cloud } from "@/content/site";
import { Button, Container, SectionHeading, delay } from "./ui";
import { CloudIcon, DatabaseIcon, MailIcon, ShieldIcon } from "./icons";

const icons = [ShieldIcon, MailIcon, CloudIcon, DatabaseIcon];

export default function CloudGrid() {
  return (
    <section id="cloud" className="relative overflow-hidden bg-night py-20 text-white md:py-28">
      {/* แสงฟุ้งลอยช้าๆ เป็นพื้นหลัง */}
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[520px] animate-[float_14s_ease-in-out_infinite] rounded-full bg-brand/30 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-48 -left-40 size-[420px] animate-[float_18s_ease-in-out_infinite_reverse] rounded-full bg-sky-500/15 blur-3xl" />
      <Container className="relative">
        <SectionHeading dark eyebrow={cloud.eyebrow} title={cloud.title} subtitle={cloud.subtitle} />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
          {cloud.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <li
                key={item.title}
                data-reveal
                style={delay(i * 70)}
                className="group rounded-[var(--radius-card)] border border-white/10 bg-white/5 p-8 backdrop-blur transition-[background-color,border-color,transform] duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:bg-white/10"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-brand transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon width={24} height={24} />
                </span>
                <h3 className="mt-8 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.desc}</p>
              </li>
            );
          })}
        </ul>
        <div data-reveal className="mt-12 flex justify-center">
          <Button href="#contact" variant="light">ปรึกษาเรื่อง Cloud</Button>
        </div>
      </Container>
    </section>
  );
}
