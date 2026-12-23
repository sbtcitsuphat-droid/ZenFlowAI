import { GUIDE_STEPS } from "../content";
import { Icon } from "./Icon";

/** "ขั้นที่ 1 · เลือกสินค้า" -> "เลือกสินค้า": the number is drawn beside it. */
const shortLabel = (tabLabel: string) => tabLabel.split(" · ").slice(1).join(" · ") || tabLabel;

export function GuideTabs() {
  return (
    <section id="guide" className="zf-section zf-band">
      <div className="zf-wrap">
        <h2 className="zf-h2">สร้างงานใน {GUIDE_STEPS.length} ขั้นตอน</h2>
        <p className="zf-lead">กดปุ่มส้ม “+ สร้างงานใหม่” แล้วทำตามแถบขั้นตอนในโปรแกรม จนส่งงานเข้าคิว</p>

        <ol className="mt-8 grid gap-x-6 xl:grid-cols-3">
          {GUIDE_STEPS.map((step, idx) => (
            <li
              key={step.id}
              className="border-t border-[var(--zf-line-strong)] py-5 max-xl:grid max-xl:grid-cols-[48px_1fr] xl:py-6"
            >
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[var(--zf-orange-soft)] text-lg font-bold text-[var(--zf-orange-text)]"
              >
                {idx + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold leading-snug xl:mt-4">{shortLabel(step.tabLabel)}</h3>
                <p className="mt-1.5 text-base text-[var(--zf-text-2)]">{step.summary}</p>
                <details className="zf-fold mt-1">
                  <summary className="min-h-11! justify-start! text-sm text-[var(--zf-orange-text)]!">
                    ดูรายละเอียดขั้นนี้
                    <Icon name="down" />
                  </summary>
                  <ul className="space-y-2 pb-2 text-sm leading-relaxed text-[var(--zf-text-2)]">
                    {step.checklist.map((point) => (
                      <li key={point} className="flex gap-2">
                        <Icon name="check" className="mt-0.5 h-5 w-5 text-[var(--zf-ok-text)]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </details>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
