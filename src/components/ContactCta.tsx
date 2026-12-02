import { contact } from "@/content/site";
import { Container, SectionHeading, delay } from "./ui";
import { ChatIcon, MailIcon, PhoneIcon, PinIcon } from "./icons";

const channels = [
  { icon: PhoneIcon, label: "โทรหาเรา", value: contact.phone, href: contact.phoneHref },
  { icon: MailIcon, label: "อีเมล", value: contact.email, href: `mailto:${contact.email}` },
  { icon: ChatIcon, label: "LINE Official", value: contact.line, href: contact.lineHref, external: true },
];

export default function ContactCta() {
  return (
    <section id="contact" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="ติดต่อเรา"
          title="พร้อมดูแลระบบไอทีของคุณ"
          subtitle="สอบถามข้อมูล ปรึกษาปัญหาไอที หรือสนใจสมัครแพ็กเกจ ทีมผู้เชี่ยวชาญของเราพร้อมให้บริการ"
        />
        <ul className="mt-12 grid gap-4 md:grid-cols-3 md:gap-6">
          {channels.map(({ icon: Icon, label, value, href, external }, i) => (
            <li key={label} data-reveal style={delay(i * 70)}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex h-full flex-col items-start rounded-[var(--radius-card)] border border-line p-8 transition-[background-color,color,border-color,transform] duration-300 hover:-translate-y-1.5 hover:border-ink hover:bg-ink hover:text-white active:scale-[0.98]"
              >
                <span className="grid size-12 place-items-center rounded-full bg-surface text-brand transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-white/10 group-hover:text-sky-300">
                  <Icon />
                </span>
                <span className="mt-6 text-sm text-ink-soft group-hover:text-slate-400">{label}</span>
                <span className="mt-1 flex w-full items-center justify-between gap-2 break-all text-lg font-bold">
                  {value}
                  <span aria-hidden className="shrink-0 -translate-x-2 opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                    →
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        {/* ที่อยู่ + แผนที่ (Google Maps ตำแหน่งเดียวกับเว็บเดิม) */}
        <div className="mt-6 grid gap-4 md:mt-8 md:gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
          <div data-reveal className="flex flex-col justify-between rounded-[var(--radius-card)] bg-surface p-8">
            <div>
              <span className="grid size-12 place-items-center rounded-full bg-white text-brand">
                <PinIcon />
              </span>
              <h3 className="mt-6 text-xl font-bold">สำนักงานของเรา</h3>
              <address className="mt-3 text-ink-soft not-italic leading-relaxed">{contact.address}</address>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={contact.mapHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-[background-color,transform] duration-200 ease-out hover:bg-brand active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                เปิดใน Google Maps
                <span className="sr-only"> (เปิดแท็บใหม่)</span>
              </a>
            </div>
          </div>

          <div data-reveal style={delay(100)} className="skeleton relative min-h-[240px] overflow-hidden rounded-[var(--radius-card)] lg:min-h-[300px]">
            <iframe
              src={contact.mapEmbed}
              title="แผนที่ตำแหน่งสำนักงาน Guru IT Solution"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0 grayscale-[20%] transition-[filter] duration-500 ease-out hover:grayscale-0"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
