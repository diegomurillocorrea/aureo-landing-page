import { steps } from "@/lib/content";

export function Steps() {
  return (
    <section id="como" className="bg-tinta text-crema">
      <div className="wrap section-y">
        <h2 className="title mb-14">Mandas el recibo y ya está</h2>
        <ol className="flex flex-wrap gap-x-9 gap-y-12">
          {steps.map(({ title, detail }, index) => (
            <li
              key={title}
              className="min-w-0 flex-[1_1_280px] border-t-[3px] border-ambar pt-[22px]"
            >
              <div
                aria-hidden="true"
                className="text-[clamp(64px,7vw,96px)] leading-none font-bold tracking-[-0.04em] text-ambar"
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
