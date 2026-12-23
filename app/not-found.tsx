import Link from "next/link";
import { Navbar } from "./zenflow/components/Navbar";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--zf-bg)] text-[var(--zf-text)]">
      <Navbar />
      <main className="zf-wrap flex flex-1 flex-col justify-center py-20">
        <p className="text-xl font-semibold text-[var(--zf-orange-text)]">404</p>
        <h1 className="zf-h2 mt-2">ไม่พบหน้านี้</h1>
        <p className="zf-lead">ลิงก์อาจถูกย้ายหรือพิมพ์ผิด กลับไปหน้าแรกหรือเปิดพรอมต์ฟรีแทนได้</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/" className="zf-btn zf-glow-btn">
            กลับหน้าแรก
          </Link>
          <Link href="/free" className="zf-btn zf-ghost-btn">
            เปิดพรอมต์ฟรี
          </Link>
        </div>
      </main>
    </div>
  );
}
