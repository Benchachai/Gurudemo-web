import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PortfolioSection from "@/components/PortfolioSection";
import { Button, Container, SectionHeading, delay } from "@/components/ui";
import { FadeImage, RevealObserver } from "@/components/motion";
import { contact, gallery } from "@/content/site";

export const metadata: Metadata = {
  title: "ผลงานของเรา | Guru IT Solution",
  description: "ผลงานติดตั้งและดูแลระบบไอทีจากหน้างานจริงของ Guru IT Solution — Network, CCTV, Microsoft 365, Data Center",
};

export default function PortfolioPage() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 md:h-[4.5rem] md:px-8 lg:px-12">
          <Link href="/" className="shrink-0 transition-transform active:scale-95" aria-label="Guru IT Solution หน้าแรก">
            <Image src="/images/logo.png" alt="Guru IT Solution" width={364} height={138} priority className="h-9 w-auto md:h-11" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1 rounded-full border border-line px-4 py-2 text-sm font-medium text-ink-soft transition hover:border-brand hover:text-brand"
          >
            <span aria-hidden>←</span> กลับหน้าแรก
          </Link>
        </div>
      </header>

      <main>
        <PortfolioSection />

        <section className="pb-20 md:pb-28">
          <Container>
            <SectionHeading eyebrow={gallery.eyebrow} title={gallery.title} subtitle={gallery.subtitle} />
            {/* masonry ด้วย CSS columns — รูปคงสัดส่วนเดิม ไม่ถูกครอป */}
            <ul className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3 md:gap-6">
              {gallery.images.map((img, i) => (
                <li key={img.src} data-reveal style={delay((i % 3) * 80)} className="mb-4 break-inside-avoid md:mb-6">
                  <a
                    href={img.src}
                    target="_blank"
                    rel="noopener"
                    className="skeleton group block overflow-hidden rounded-[var(--radius-card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    aria-label={`ดูภาพขนาดเต็ม: ${img.alt}`}
                  >
                    <FadeImage
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                      className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <div data-reveal className="mt-14 flex flex-col items-center gap-4 text-center">
              <p className="text-lg font-semibold">สนใจให้ทีมงานดูแลระบบไอทีของคุณ?</p>
              <div className="flex flex-wrap justify-center gap-3">
                <Button href="/#contact">ปรึกษาทีมงาน</Button>
                <Button href={contact.facebook} variant="outline">ดูผลงานเพิ่มเติมบน Facebook</Button>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <RevealObserver />
    </>
  );
}
