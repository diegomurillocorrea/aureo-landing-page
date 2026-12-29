import Image from "next/image";
import type { Logo } from "@/lib/content";

export function LogoTile({ logo, className = "" }: { logo: Logo; className?: string }) {
  return (
    <li
      className={`aspect-square overflow-hidden rounded-[clamp(14px,1.7vw,22px)] bg-white ${className}`}
    >
      <Image
        src={logo.src}
        alt={logo.name}
        width={320}
        height={320}
        sizes="(max-width: 640px) 25vw, 140px"
        className="size-full object-cover"
      />
    </li>
  );
}
