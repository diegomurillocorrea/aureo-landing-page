import { Suspense } from "react";
import { type Catalog, getServices, getServicesSnapshot } from "@/lib/services";
import { site } from "@/lib/site";
import { ButtonLink } from "./button-link";
import { LogoTile } from "./logo-tile";

/** Aureo Games es otra marca: aquí solo se menciona, sin mezclarla con los recibos. */
export function Games() {
  return (
    <Suspense fallback={<GamesFrom source={getServicesSnapshot} />}>
      <GamesFrom source={getServices} />
    </Suspense>
  );
}

async function GamesFrom({ source }: { source: () => Promise<Catalog> }) {
  const { games } = await source();
  if (games.length === 0) return null;

  return (
    <section id="games" className="bg-marea-oscura text-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-16 gap-y-8 py-[clamp(48px,5vw,72px)]">
        <div data-reveal="left" className="min-w-0 flex-[1_1_380px] max-sm:basis-full">
          <h2 className="title mb-3 text-[clamp(30px,3.4vw,44px)]">
            ¿Buscas recargas de videojuegos?
          </h2>
          <p className="copy text-[19px] text-[#e6f0f2]">
            Para eso está Aureo Games, nuestra otra marca.
          </p>
          {site.gamesUrl && (
            <div className="mt-6">
              <ButtonLink href={site.gamesUrl} variant="blanco">
                Ir a Aureo Games
              </ButtonLink>
            </div>
          )}
        </div>
        <ul
          data-reveal="pop"
          className="grid grid-cols-[repeat(5,min((100vw-80px)/5,clamp(72px,8vw,112px)))] gap-[clamp(10px,1.4vw,18px)]"
        >
          {games.map((service, index) => (
            <LogoTile key={service.id} service={service} index={index * 2} />
          ))}
        </ul>
      </div>
    </section>
  );
}
