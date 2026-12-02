import Header from "@/components/Header";
import HeroCarousel from "@/components/HeroCarousel";
import ServiceShowcase from "@/components/ServiceShowcase";
import PainPoints from "@/components/PainPoints";
import WhyUs from "@/components/WhyUs";
import PortfolioSection from "@/components/PortfolioSection";
import CloudGrid from "@/components/CloudGrid";
import Rental from "@/components/Rental";
import Packages from "@/components/Packages";
import ContactCta from "@/components/ContactCta";
import Footer from "@/components/Footer";
import { RevealObserver, SmoothScroll } from "@/components/motion";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroCarousel />
        <ServiceShowcase />
        <PainPoints />
        <WhyUs />
        <PortfolioSection />
        <CloudGrid />
        <Rental />
        <Packages />
        <ContactCta />
      </main>
      <Footer />
      {/* อยู่ใน page (ไม่ใช่ layout) เพื่อเริ่มทำงานหลัง page hydrate เสร็จ */}
      <RevealObserver />
      <SmoothScroll />
    </>
  );
}
