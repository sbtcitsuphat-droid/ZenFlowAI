import { FAQ_ENTRIES } from "../content";
import { Icon } from "./Icon";

export function FaqAccordion() {
  return (
    <section id="faq" className="zf-section zf-band">
      <div className="zf-wrap grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div>
          <h2 className="zf-h2">คำถามที่พบบ่อย</h2>
          <p className="zf-lead">ไม่เจอคำตอบ กดปุ่มช่วยเหลือที่เมนูด้านบนได้ทุกหน้า</p>
        </div>
        <div className="divide-y divide-[var(--zf-line)] border-y border-[var(--zf-line)]">
          {FAQ_ENTRIES.map((faq) => (
            <details key={faq.id} className="zf-faq-details zf-fold">
              <summary className="py-4 text-lg leading-snug hover:text-[var(--zf-orange-text)]!">
                {faq.question}
                <Icon name="down" />
              </summary>
              <p className="max-w-[75ch] pb-5 text-base text-[var(--zf-text-2)]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
