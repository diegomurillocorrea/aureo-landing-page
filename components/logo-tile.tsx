import Image from "next/image";
import type { CSSProperties } from "react";
import type { Service } from "@/lib/services";

type Props = { service: Service; index: number; className?: string };

export function LogoTile({ service, index, className = "" }: Props) {
  return (
    <li style={{ "--i": index } as CSSProperties} className={className}>
      <div className="aspect-square overflow-hidden rounded-[clamp(14px,1.7vw,22px)] bg-white transition-[translate,rotate,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:-rotate-2 hover:shadow-[0_14px_28px_rgb(22_58_74/0.2)]">
        {service.logo ? (
          <Image
            src={service.logo}
            alt={service.name}
            width={320}
            height={320}
            sizes="(max-width: 640px) 25vw, 140px"
            className="size-full object-contain"
          />
        ) : (
          <span className="flex size-full items-center justify-center p-2 text-center text-[clamp(12px,1.2vw,16px)] leading-tight font-bold break-words text-tinta">
            {service.name}
          </span>
        )}
      </div>
    </li>
  );
}
