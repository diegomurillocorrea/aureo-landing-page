import Image from "next/image";
import { whatsappHref } from "@/lib/site";
import { ButtonLink } from "./button-link";

export function Hero() {
  return (
    <div className="bg-tinta text-crema">
      <section className="wrap relative z-10 pt-[calc(92px+clamp(28px,3.6vw,52px))]">
        <h1 className="enter mb-8 max-w-[13.5em] text-[clamp(39px,4.9vw,70px)] leading-[1.02] font-bold tracking-[-0.03em] text-balance">
          ¿Haces colas extremas en centros comerciales para pagar tus recibos?
        </h1>
        <div className="enter flex flex-wrap gap-3.5 [animation-delay:150ms]">
          <ButtonLink href={whatsappHref} variant="ambar">
            Pagar sin hacer cola
          </ButtonLink>
          <ButtonLink href="#servicios" variant="borde">
            Ver servicios
          </ButtonLink>
        </div>
      </section>

      <Image
        src="/illustrations/fila.svg"
        alt="Una fila larguísima de personas con recibos en la mano frente a una sola caja abierta. Un torogoz las mira desde el techo."
        width={1440}
        height={520}
        preload
        className="enter-scene mt-10 h-[270px] w-full object-cover object-right-bottom min-[1001px]:mt-[-14.5vw] min-[1001px]:aspect-[1440/520] min-[1001px]:h-auto"
      />
    </div>
  );
}
