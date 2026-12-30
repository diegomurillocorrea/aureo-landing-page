import { type CSSProperties, Suspense } from "react";
import { type Catalog, getServices, getServicesSnapshot } from "@/lib/services";
import { whatsappHref } from "@/lib/site";
import { LogoTile } from "./logo-tile";

/** Columnas que ocupa la última casilla para cerrar la fila (mínimo dos). */
function closingSpan(count: number, columns: number) {
  const free = columns - (count % columns);
  return free === 1 ? columns : free;
}

/** "Agua, luz y teléfono." */
function toSentence(categories: string[]) {
  const text = new Intl.ListFormat("es").format(categories);
  return text && `${text[0].toUpperCase()}${text.slice(1)}.`;
}

export function Services() {
  return (
    <Suspense fallback={<ServicesFrom source={getServicesSnapshot} />}>
      <ServicesFrom source={getServices} />
    </Suspense>
  );
}

async function ServicesFrom({ source }: { source: () => Promise<Catalog> }) {
  const { bills, categories } = await source();

  return (
    <section id="servicios" className="wrap section-y">
      <div
        data-reveal
        className="mb-11 flex flex-wrap items-end justify-between gap-x-12 gap-y-[18px]"
      >
        <h2 className="title flex-[1_1_420px] max-sm:basis-full">
          Todo esto lo puedes pagar con Aureo
        </h2>
        <p className="copy max-w-[420px] flex-[1_1_320px] text-gris">
          {toSentence(categories)}
        </p>
      </div>
      <ul
        data-reveal="pop"
        className="grid grid-cols-4 gap-[clamp(10px,1.4vw,18px)] min-[641px]:grid-cols-8"
      >
        {bills.map((service, index) => (
          <LogoTile key={service.id} service={service} index={index} />
        ))}
        <li
          style={
            {
              "--i": bills.length,
              "--mobile": `span ${closingSpan(bills.length, 4)}`,
              "--desktop": `span ${closingSpan(bills.length, 8)}`,
            } as CSSProperties
          }
          className="[grid-column:var(--mobile)] min-[641px]:[grid-column:var(--desktop)]"
        >
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-full min-h-20 flex-col justify-center rounded-[clamp(14px,1.7vw,22px)] bg-tinta px-[clamp(12px,2vw,28px)] py-3 text-crema transition-colors hover:bg-[#22505f]"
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
