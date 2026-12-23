import Image from "next/image";
import Link from "next/link";
import { Navbar } from "./zenflow/components/Navbar";
import { assetUrl } from "./zenflow/content";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--zf-bg)] text-[var(--zf-text)]">
      <Navbar />

      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-5 py-20 sm:px-6">
        <div
          aria-hidden="true"
          className="zf-grid-floor pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-50"
        />
        <div
          aria-hidden="true"
          className="zf-ambient-glow pointer-events-none absolute inset-0 m-auto h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.22)_0%,rgba(255,107,0,0)_70%)] blur-2xl"
        />

        <div className="zf-conic-card relative z-10 w-full max-w-lg rounded-3xl p-8 text-center sm:p-10">
          <div className="mx-auto mb-5 h-16 w-16 overflow-hidden rounded-2xl border border-[var(--zf-orange-line)] shadow-[0_0_24px_rgba(255,107,0,0.35)]">
            <Image
              src={assetUrl("/zenflow-logo.jpg")}
              alt="ZenFlowAI"
              width={64}
              height={64}
              className="h-full w-full object-cover"
            />
          </div>

          <p className="font-mono text-5xl font-extrabold tracking-tight bg-gradient-to-r from-[var(--zf-orange-ink)] to-[var(--zf-orange-text)] bg-clip-text text-transparent sm:text-6xl">
            404
          </p>
          <h1 className="mt-3 text-2xl font-bold text-[var(--zf-text)] sm:text-3xl">
            ไม่พบหน้าที่คุณต้องการ
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--zf-text-2)]">
            ลิงก์นี้อาจถูกย้าย ลบออก หรือพิมพ์ที่อยู่ไม่ถูกต้อง สามารถกลับไปยังหน้าแรกของ ZenFlowAI หรือเปิดคลังพรอมต์ฟรีได้ด้านล่าง
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm zf-glow-btn"
            >
              กลับหน้าแรก
            </Link>
            <Link
              href="/free"
              className="inline-flex h-11 items-center justify-center rounded-xl px-5 text-sm font-semibold zf-ghost-btn"
            >
              คลังพรอมต์ฟรี 50 แบบ
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
