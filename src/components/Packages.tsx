import { packages } from "@/content/site";
import { Container, SectionHeading, delay } from "./ui";
import { CheckIcon } from "./icons";

/**
 * การ์ดแพ็กเกจ: ปกติเป็นสีขาวทุกใบ → เปลี่ยนเป็นสีดำเมื่อเอาเมาส์ไปชี้ (หรือโฟกัสด้วยคีย์บอร์ด)
 * ลูกในการ์ดสลับสีตามด้วย group-hover / group-focus-within · มือถือ (ไม่มี hover) ใช้สีขาวตลอด
 */
export default function Packages() {
  return (
    <section id="packages" className="bg-surface py-20 md:py-28">
      <Container>
        <SectionHeading eyebrow={packages.eyebrow} title={packages.title} subtitle={packages.subtitle} />
        <p data-reveal style={delay(220)} className="mt-6 text-center">
          <span className="inline-block animate-[wiggle_3s_ease-in-out_2s_infinite] rounded-full bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent">
            {packages.discount}
          </span>
        </p>

        <ul className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4 md:gap-6">
          {packages.plans.map((plan, i) => (
            <li key={plan.name} data-reveal style={delay(i * 70)}>
              <div className="group relative flex h-full flex-col rounded-[var(--radius-card)] bg-white p-8 text-ink transition-[transform,box-shadow,background-color,color] duration-300 ease-out focus-within:-translate-y-2 focus-within:bg-ink focus-within:text-white focus-within:shadow-2xl hover:-translate-y-2 hover:bg-ink hover:text-white hover:shadow-2xl hover:shadow-ink/20">
                {plan.badge && (
                  <span
                    className={`absolute right-6 top-6 rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-300 ${
                      plan.badge === "ยอดนิยม"
                        ? "bg-accent text-white"
                        : "bg-brand/10 text-brand group-hover:bg-white/15 group-hover:text-sky-300 group-focus-within:bg-white/15 group-focus-within:text-sky-300"
                    }`}
                  >
                    {plan.badge}
                  </span>
                )}
                <h3 className="text-sm font-bold tracking-wider">{plan.name}</h3>
                <p className="mt-4 text-xl font-semibold text-brand transition-colors duration-300 group-hover:text-sky-300 group-focus-within:text-sky-300">
                  {plan.price}
                </p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6 text-sm transition-colors duration-300 group-hover:border-white/15 group-focus-within:border-white/15">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-2.5">
                      <CheckIcon
                        width={18}
                        height={18}
                        strokeWidth={2.5}
                        className="shrink-0 text-brand transition-colors duration-300 group-hover:text-sky-300 group-focus-within:text-sky-300"
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="mt-8 inline-flex w-full items-center justify-center rounded-full border border-ink px-6 py-3 text-sm font-semibold text-ink transition-[background-color,color,border-color,transform] duration-300 ease-out active:scale-95 group-hover:border-white group-hover:bg-white group-focus-within:border-white group-focus-within:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  ขอใบเสนอราคา
                </a>
              </div>
            </li>
          ))}
        </ul>
        <p data-reveal className="mt-8 text-center text-sm text-ink-soft">
          ทีมงานจะติดต่อกลับและส่งใบเสนอราคาให้คุณภายใน 24 ชั่วโมง
        </p>
      </Container>
    </section>
  );
}
