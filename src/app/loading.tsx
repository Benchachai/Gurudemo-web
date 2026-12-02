/**
 * Skeleton ทั้งหน้า — Next.js แสดงอัตโนมัติระหว่างโหลดหน้า/เปลี่ยนหน้า
 * โครงตรงกับ layout จริง: header → hero → หัวข้อ section → การ์ด
 */
function Bar({ className = "" }: { className?: string }) {
  return <div className={`skeleton rounded-full ${className}`} />;
}

export default function Loading() {
  return (
    <div aria-busy="true" aria-label="กำลังโหลด" className="min-h-screen">
      {/* Promo */}
      <div className="h-9 bg-ink" />

      {/* Header */}
      <div className="border-b border-line">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 md:h-[4.5rem] md:px-8 lg:px-12">
          <Bar className="h-9 w-28 !rounded-lg" />
          <div className="hidden gap-8 lg:flex">
            {Array.from({ length: 6 }).map((_, i) => (
              <Bar key={i} className="h-4 w-16" />
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Bar className="size-9" />
            <Bar className="size-9" />
            <Bar className="hidden h-10 w-32 md:block" />
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="skeleton-dark relative h-[78svh] max-h-[860px] min-h-[520px]">
        <div className="mx-auto flex h-full max-w-[1440px] items-center px-4 md:px-8 lg:px-12">
          <div className="w-full max-w-xl space-y-5">
            <div className="h-7 w-48 rounded-full bg-white/10" />
            <div className="h-12 w-4/5 rounded-xl bg-white/10 md:h-16" />
            <div className="h-12 w-3/5 rounded-xl bg-white/10 md:h-16" />
            <div className="h-5 w-full rounded-full bg-white/10" />
            <div className="flex gap-3 pt-3">
              <div className="h-12 w-36 rounded-full bg-white/15" />
              <div className="h-12 w-36 rounded-full bg-white/10" />
            </div>
          </div>
        </div>
      </div>

      {/* Section */}
      <div className="mx-auto max-w-[1440px] px-4 py-20 md:px-8 lg:px-12">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4">
          <Bar className="h-4 w-32" />
          <Bar className="h-10 w-3/4 !rounded-xl" />
          <Bar className="h-4 w-full" />
        </div>
        <div className="mt-10 flex justify-center gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Bar key={i} className="h-10 w-24" />
          ))}
        </div>
        <div className="mt-10 grid overflow-hidden rounded-[var(--radius-card)] bg-surface md:grid-cols-2">
          <div className="skeleton aspect-[4/3] md:aspect-auto md:min-h-[460px]" />
          <div className="space-y-4 p-8 md:p-14">
            <Bar className="h-8 w-2/3 !rounded-lg" />
            <Bar className="h-4 w-full" />
            <Bar className="h-4 w-5/6" />
            <div className="space-y-3 pt-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <Bar key={i} className="h-5 w-11/12" />
              ))}
            </div>
            <div className="flex gap-3 pt-6">
              <Bar className="h-12 w-36" />
              <Bar className="h-12 w-32" />
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-4 rounded-[var(--radius-card)] bg-surface p-8">
              <Bar className="size-12 !rounded-2xl" />
              <Bar className="h-6 w-2/3" />
              <Bar className="h-4 w-full" />
              <Bar className="h-4 w-4/5" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
