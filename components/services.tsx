import { services } from "@/lib/content";
import { whatsappHref } from "@/lib/site";
import { LogoTile } from "./logo-tile";

export function Services() {
  return (
    <section id="servicios" className="wrap section-y">
      <div className="mb-11 flex flex-wrap items-end justify-between gap-x-12 gap-y-[18px]">
        <h2 className="title flex-[1_1_420px] max-sm:basis-full">
          Todo esto lo puedes pagar con Aureo
        </h2>
        <p className="copy max-w-[420px] flex-[1_1_320px] text-gris">
          Luz, teléfono, cable, créditos y catálogos.
        </p>
      </div>
      <ul className="grid grid-cols-4 gap-[clamp(10px,1.4vw,18px)] min-[641px]:grid-cols-8">
        {services.map((logo) => (
          <LogoTile key={logo.src} logo={logo} className="ring-1 ring-[#d3dfe1]" />
        ))}
        <li className="col-span-2">
          <a
            href={whatsappHref}
            className="flex h-full flex-col justify-center rounded-[clamp(14px,1.7vw,22px)] bg-tinta px-[clamp(12px,2vw,28px)] text-crema transition-colors hover:bg-[#22505f]"
          >
            <span className="text-[clamp(16px,1.9vw,26px)] leading-tight font-bold">
              ¿No ves el tuyo?
            </span>
            <span className="mt-1 text-[clamp(14px,1.3vw,18px)] font-semibold text-ambar">
              Pregúntanos
            </span>
          </a>
        </li>
      </ul>
      <p className="mt-5 text-sm text-gris">
        Las marcas y los logos pertenecen a sus dueños.
      </p>
    </section>
  );
}
