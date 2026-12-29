import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-tinta text-niebla">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-5 py-10">
        <Image src="/brand/logo.svg" alt="Aureo" width={140} height={36} />
        <span>Pagamos tus recibos · El Salvador</span>
        <span>Aureo © 2026</span>
      </div>
    </footer>
  );
}
