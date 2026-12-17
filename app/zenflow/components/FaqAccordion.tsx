import { FAQ_ENTRIES } from "../content";
import { Reveal } from "./Reveal";

export function FaqAccordion() {
  return (
    <section id="faq" className="scroll-mt-24 mx-auto max-w-[1160px] px-5 py-16 sm:px-6 md:py-24">
      <div className="mb-10 max-w-2xl">
        <Reveal index={0}>
          <span className="zf-section-pill">
            FAQ · คำถามที่พบบ่อย
          </span>
        </Reveal>
        <Reveal index={1}>
          <h2 className="zf-headline-gradient mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            คำถามที่พบบ่อย
          </h2>
        </Reveal>
        <Reveal index={2}>
          <p className="mt-3 text-base text-[var(--zf-text-2)]">
            รวมคำตอบยอดฮิตเรื่องเครื่องที่รองรับ การใช้งาน AI ช่องทางโพสต์ และการย้าย License
          </p>
        </Reveal>
      </div>

      <div className="space-y-3">
        {FAQ_ENTRIES.map((faq) => (
          <Reveal key={faq.id} index={0}>
            <details className="zf-faq-details zf-rim-card group rounded-2xl px-5 py-4 open:border-[var(--zf-orange-line)] open:shadow-[inset_0_1px_0_rgba(255,200,140,0.16),0_16px_38px_-16px_rgba(255,107,0,0.28)]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-white">
                <span>{faq.question}</span>
                <span
                  aria-hidden="true"
                  className="zf-faq-icon flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] font-mono text-base text-[var(--zf-orange-hi)] group-open:rotate-45 group-open:border-[var(--zf-orange-line)] group-open:bg-[var(--zf-orange-soft)]"
                >
                  +
                </span>
              </summary>
              <p className="mt-3.5 border-t border-white/[0.07] pt-3.5 text-sm leading-relaxed text-[var(--zf-text-2)]">
                {faq.answer}
              </p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
