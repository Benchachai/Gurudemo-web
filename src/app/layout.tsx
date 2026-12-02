import type { Metadata } from "next";
import { Prompt } from "next/font/google";
import { BackToTop, FloatingLine } from "@/components/motion";
import "./globals.css";

const prompt = Prompt({
  variable: "--font-prompt",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Guru IT Solution | บริการไอทีแบบครบวงจรสำหรับ SME",
  description:
    "Guru IT Solution ให้บริการดูแลระบบคอมพิวเตอร์และเครือข่ายแบบครบวงจร (One-Stop IT Service) แพ็กเกจ IT Maintenance รายเดือน, Cloud Solution และเช่าอุปกรณ์ระดับ Enterprise",
  // ไอคอนแท็บ: ใช้ไฟล์ใน src/app (favicon.ico, icon.png, apple-icon.png) — Next.js ใส่ <link> ให้อัตโนมัติ
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" suppressHydrationWarning>
      <head>
        {/* เปิดใช้ scroll-reveal เฉพาะเมื่อมี JS — ถ้า JS ไม่ทำงาน เนื้อหายังแสดงครบ */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className={`${prompt.variable} antialiased`}>
        {children}
        <FloatingLine />
        <BackToTop />
      </body>
    </html>
  );
}
