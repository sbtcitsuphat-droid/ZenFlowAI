import { FAQ_ENTRIES } from "../content";
import { Reveal } from "./Reveal";

export function FaqAccordion() {
  return (
    <section id="faq" className="scroll-mt-24 mx-auto max-w-[1160px] px-5 py-16 sm:px-6 md:py-24">
      <div className="mb-10 max-w-2xl">
        <Reveal index={0}>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--zf-text)] sm:text-4xl">
            คำถามที่พบบ่อย
          </h2>
        </Reveal>
        <Reveal index={1}>
          <p className="mt-3 text-base text-[var(--zf-text-2)]">
            รวมคำตอบเรื่องสเปก Windows, AI 10 ค่าย (Gemini 4), ช่องทางโพสต์ ป้าย AI, ย้าย License และตรวจเครื่อง
          </p>
        </Reveal>
      </div>

      <div className="space-y-3">
        {FAQ_ENTRIES.map((faq) => (
          <Reveal key={faq.id} index={0}>
            <details className="zf-faq-details zf-rim-card group rounded-xl px-5 py-4 open:border-[var(--zf-orange-line)] open:shadow-[0_14px_34px_-16px_rgba(255,107,0,0.28)]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-[var(--zf-text)]">
                <span>{faq.question}</span>
                <span
                  aria-hidden="true"
                  className="zf-faq-icon shrink-0 font-mono text-lg text-[var(--zf-orange-hi)] group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 border-t border-[var(--zf-line)] pt-3 text-sm leading-relaxed text-[var(--zf-text-2)]">
                {faq.answer}
              </p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
