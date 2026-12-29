import type { CSSProperties } from "react";
import { steps } from "@/lib/content";

export function Steps() {
  return (
    <section id="como" className="bg-tinta text-crema">
      <div className="wrap section-y">
        <h2 data-reveal className="title mb-14">Mandas el recibo y ya está</h2>
        <ol data-reveal="steps" className="flex flex-wrap gap-x-9 gap-y-12">
          {steps.map(({ title, detail }, index) => (
            <li
              key={title}
              style={{ "--i": index * 3 } as CSSProperties}
              className="relative min-w-0 flex-[1_1_280px] pt-[25px]"
            >
              <span className="step-line absolute inset-x-0 top-0 h-[3px] origin-left bg-ambar" />
              <div
                aria-hidden="true"
                className="step-number origin-bottom-left text-[clamp(64px,7vw,96px)] leading-none font-bold tracking-[-0.04em] text-ambar"
              >
                {index + 1}
              </div>
              <h3 className="mt-[18px] mb-2 text-[28px] leading-[1.15] font-bold tracking-[-0.015em]">
                {title}
              </h3>
              <p className="copy text-niebla">{detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
