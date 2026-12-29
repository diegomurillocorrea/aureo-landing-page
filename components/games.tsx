import { games } from "@/lib/content";
import { site } from "@/lib/site";
import { ButtonLink } from "./button-link";
import { LogoTile } from "./logo-tile";

/** Aureo Games es otra marca: aquí solo se menciona, sin mezclarla con los recibos. */
export function Games() {
  return (
    <section id="games" className="bg-marea-oscura text-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-16 gap-y-8 py-[clamp(48px,5vw,72px)]">
        <div className="min-w-0 flex-[1_1_380px] max-sm:basis-full">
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
        <ul className="flex gap-[clamp(10px,1.4vw,18px)]">
          {games.map((logo) => (
            <LogoTile key={logo.src} logo={logo} className="w-[min(19vw,clamp(72px,8vw,112px))]" />
          ))}
        </ul>
      </div>
    </section>
  );
}
