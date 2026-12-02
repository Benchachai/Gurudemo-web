import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "light" | "outline-light";
  className?: string;
};

const variants = {
  primary: "bg-ink text-white hover:bg-brand",
  outline: "border border-ink text-ink hover:bg-ink hover:text-white",
  light: "bg-white text-ink hover:bg-surface",
  "outline-light": "border border-white text-white hover:bg-white hover:text-ink",
};

/** ปุ่มทรง pill — hover เปลี่ยนสี (คอม), กดแล้วยุบเล็กน้อย (มือถือ) */
export function Button({ href, children, variant = "primary", className = "" }: ButtonProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-[background-color,color,border-color,transform] duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

/** หัวข้อ section: eyebrow → title → subtitle (ไล่ขึ้นทีละบรรทัดตอนเลื่อนมาถึง) */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  dark?: boolean;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p data-reveal className={`mb-3 text-sm font-semibold tracking-wide ${dark ? "text-sky-300" : "text-brand"}`}>
          {eyebrow}
        </p>
      )}
      <h2
        data-reveal
        style={{ "--d": "80ms" } as React.CSSProperties}
        className={`text-3xl font-bold leading-tight md:text-[2.75rem] ${dark ? "text-white" : "text-ink"}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          data-reveal
          style={{ "--d": "160ms" } as React.CSSProperties}
          className={`mt-4 text-base md:text-lg ${dark ? "text-slate-300" : "text-ink-soft"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1440px] px-4 md:px-8 lg:px-12 ${className}`}>{children}</div>;
}

/** style helper สำหรับดีเลย์แบบไล่ลำดับ (stagger) */
export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
