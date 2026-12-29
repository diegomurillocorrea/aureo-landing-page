import Image from "next/image";
import { whatsappHref } from "@/lib/site";
import { ButtonLink } from "./button-link";

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#como", label: "Cómo funciona" },
  { href: "#comision", label: "Comisión" },
  { href: "#preguntas", label: "Preguntas" },
];

export function Hero() {
  return (
    <div className="bg-tinta text-crema">
      <header className="wrap flex h-[92px] items-center justify-between gap-6">
        <a href="#inicio">
          <Image
            src="/brand/logo.svg"
            alt="Aureo, inicio"
            width={162}
            height={42}
            loading="eager"
          />
        </a>
        <nav aria-label="Principal" className="flex items-center gap-8 font-semibold">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hidden py-3 underline-offset-8 hover:underline min-[861px]:block"
            >
              {link.label}
            </a>
          ))}
          <a
            href={whatsappHref}
            className="inline-flex min-h-[46px] items-center rounded-full border-[1.5px] border-[#8fb4bd] px-5 whitespace-nowrap transition-colors hover:bg-white/10"
          >
            Escríbenos
          </a>
        </nav>
      </header>

      <section className="wrap relative z-10 pt-[clamp(28px,3.6vw,52px)]">
        <h1 className="mb-8 max-w-[13.5em] text-[clamp(39px,4.9vw,70px)] leading-[1.02] font-bold tracking-[-0.03em] text-balance">
          ¿Haces colas extremas en centros comerciales para pagar tus recibos?
        </h1>
        <div className="flex flex-wrap gap-3.5">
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
        className="mt-10 h-[270px] w-full object-cover object-right-bottom min-[1001px]:mt-[-14.5vw] min-[1001px]:aspect-[1440/520] min-[1001px]:h-auto"
      />
    </div>
  );
}
