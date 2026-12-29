import Image from "next/image";
import { whatsappHref, whatsappLabel } from "@/lib/site";
import { ButtonLink } from "./button-link";

export function Closing() {
  return (
    <section id="pagar" className="overflow-hidden bg-ambar">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-[72px] gap-y-8 py-[72px]">
        <div className="min-w-0 flex-[1_1_440px] max-sm:basis-full">
          <h2 data-reveal className="title mb-5 text-[clamp(42px,6vw,84px)] leading-[0.98]">
            Tu próximo recibo, sin cola.
          </h2>
          <p data-reveal className="copy mb-8 max-w-[28em] text-xl leading-[1.6]">
            Mándanos tu nombre, tu apellido, el recibo y el comprobante. Nosotros
            nos encargamos.
          </p>
          <div className="pulse w-fit rounded-full">
            <ButtonLink href={whatsappHref} variant="tinta" whatsapp>
              Escribir por WhatsApp
            </ButtonLink>
          </div>
          <p className="mt-4 text-[17px] font-semibold">{whatsappLabel}</p>
        </div>
        <Image
          data-reveal="right"
          src="/illustrations/torogoz.svg"
          alt=""
          width={472}
          height={612}
          className="mx-auto h-auto w-[clamp(224px,28vw,352px)]"
        />
      </div>
    </section>
  );
}
