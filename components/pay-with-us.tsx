import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { requirements } from "@/lib/content";
import { whatsappHref } from "@/lib/site";
import { ButtonLink } from "./button-link";

export function PayWithUs() {
  return (
    <section className="bg-ambar">
      <div className="wrap section-y flex flex-wrap items-center gap-x-[88px] gap-y-12">
        <div className="min-w-0 flex-[1_1_440px] max-sm:basis-full">
          <h2
            data-reveal
            className="mb-6 text-[clamp(52px,7.4vw,104px)] leading-[0.95] font-bold tracking-[-0.04em] text-balance">
            Págalo con nosotros.
          </h2>
          <p data-reveal className="mb-8 max-w-[27em] text-[clamp(19px,1.6vw,22px)] leading-[1.6] text-pretty">
            Somos Aureo. Pagamos tu recibo por ti y te avisamos cuando está listo.
          </p>
          <h3 data-reveal className="mb-[18px] border-t-[3px] border-tinta pt-6 text-[19px] leading-[26px] font-bold">
            Para pagarlo, debes mandarnos por WhatsApp:
          </h3>
          <ul data-reveal="list" className="mb-[34px] flex flex-col gap-4">
            {requirements.map(({ title, detail }, index) => (
              <li
                key={title}
                style={{ "--i": index * 2 } as CSSProperties}
                className="flex items-start gap-3.5"
              >
                <CheckIcon />
                <div>
                  <p className="text-[clamp(20px,1.8vw,24px)] leading-[30px] font-bold">
                    {title}
                  </p>
                  {detail && <p className="text-[17px] leading-[25px]">{detail}</p>}
                </div>
              </li>
            ))}
          </ul>
          <ButtonLink href={whatsappHref} variant="tinta" whatsapp>
            Enviar mis datos
          </ButtonLink>
        </div>
        <ChatExample />
      </div>
    </section>
  );
}

function ChatExample() {
  return (
    <div
      data-reveal="chat"
      role="img"
      aria-label="Ejemplo de conversación: una clienta manda su nombre, su apellido, su recibo de internet y el comprobante de transferencia, y Aureo le confirma el pago"
      className="mx-auto flex max-w-[480px] min-w-0 flex-[1_1_360px] flex-col gap-3 rounded-[32px] bg-tinta px-[clamp(16px,2vw,24px)] pt-[22px] pb-7 max-sm:basis-full"
    >
      <div className="flex items-center gap-3 pb-2 text-crema">
        <Image
          src="/brand/icon.svg"
          alt=""
          width={46}
          height={46}
          className="rounded-full"
        />
        <span className="text-[19px] font-bold">Aureo</span>
      </div>
      <Bubble mine at={0.3}>
        Hola, soy <strong>María López</strong>. Quiero pagar mi recibo de internet
        de $25, el 4410&nbsp;2287.
      </Bubble>
      <Bubble mine at={1.1}>
        <div className="flex items-center gap-3.5">
          <ReceiptIcon />
          <div>
            <p className="font-bold">Comprobante de transferencia</p>
            <p className="text-gris">$26.00</p>
          </div>
        </div>
      </Bubble>
      <Bubble at={2.6} typing>¡Con gusto, María! Lo pagamos y te aviso.</Bubble>
      <Bubble at={4.4} typing>
        <div className="flex flex-col gap-2.5">
          <p>Hola María López.</p>
          <p>
            El pago de tu servicio de Internet, identificado con el número
            4410&nbsp;2287, se ha efectuado con éxito.
          </p>
          <p>Gracias por confiar en nosotros.</p>
        </div>
      </Bubble>
      <Bubble mine at={5.6}>¡Y sin salir de casa! Gracias.</Bubble>
    </div>
  );
}

type BubbleProps = {
  mine?: boolean;
  /** Segundos desde que el chat aparece en pantalla. */
  at: number;
  /** Muestra "escribiendo…" justo antes. */
  typing?: boolean;
  children: ReactNode;
};

function Bubble({ mine, at, typing, children }: BubbleProps) {
  const side = mine
    ? "origin-bottom-right rounded-br-[5px] bg-bruma"
    : "origin-bottom-left rounded-bl-[5px] bg-white";
  return (
    <div
      style={{ "--at": `${at}s` } as CSSProperties}
      className={`relative max-w-[86%] ${mine ? "self-end" : "self-start"}`}
    >
      {typing && (
        <span className="typing absolute top-0 left-0 flex gap-1.5 rounded-[20px] rounded-bl-[5px] bg-white px-[18px] py-[19px]">
          <i />
          <i />
          <i />
        </span>
      )}
      <div
        className={`bubble rounded-[20px] px-[18px] py-3.5 text-base leading-[23px] ${side}`}
      >
        {children}
      </div>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      className="flex-none"
    >
      <circle cx="15" cy="15" r="15" className="fill-tinta" />
      <path
        d="M9 15.5l4.2 4.2L21.5 11"
        className="stroke-ambar"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReceiptIcon() {
  return (
    <svg
      aria-hidden="true"
      width="40"
      height="48"
      viewBox="0 0 40 48"
      fill="none"
      className="flex-none"
    >
      <path
        d="M0 4a4 4 0 0 1 4-4h32a4 4 0 0 1 4 4v44l-6.7-4-6.6 4-6.7-4-6.7 4-6.6-4L0 48z"
        fill="#fff"
      />
      <path
        d="M9 13h22M9 21h22M9 29h12"
        className="stroke-marea"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
