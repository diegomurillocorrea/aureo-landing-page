"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { whatsappHref } from "@/lib/site";

const links = [
  { id: "servicios", label: "Servicios" },
  { id: "como", label: "Cómo funciona" },
  { id: "comision", label: "Comisión" },
  { id: "preguntas", label: "Preguntas" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const update = () => {
      setScrolled(scrollY > 16);
      // Sección que cruza el tercio superior de la pantalla.
      const line = innerHeight / 3;
      const current = links.find(({ id }) => {
        const box = document.getElementById(id)?.getBoundingClientRect();
        return box && box.top <= line && box.bottom > line;
      });
      setActive(current?.id ?? "");
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-tinta text-crema transition-[border-color,box-shadow] duration-300 ${
        scrolled
          ? "border-white/15 shadow-[0_8px_24px_rgb(11_33_43/0.28)]"
          : "border-transparent"
      }`}
    >
      <div
        className={`wrap flex items-center justify-between gap-6 transition-[height] duration-300 ${
          scrolled ? "h-[68px]" : "h-[92px]"
        }`}
      >
        <a href="#inicio">
          <Image
            src="/brand/logo.svg"
            alt="Aureo, inicio"
            width={162}
            height={42}
            loading="eager"
            className={`origin-left transition-transform duration-300 ${scrolled ? "scale-[0.86]" : ""}`}
          />
        </a>
        <nav aria-label="Principal" className="flex items-center gap-8 font-semibold">
          {links.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className="relative hidden py-3 after:absolute after:inset-x-0 after:bottom-1.5 after:h-[3px] after:origin-left after:scale-x-0 after:rounded-full after:bg-ambar after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current]:after:scale-x-100 min-[861px]:block"
            >
              {label}
            </a>
          ))}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-[46px] items-center rounded-full border-[1.5px] px-5 whitespace-nowrap transition-colors duration-300 ${
              scrolled
                ? "border-ambar bg-ambar text-tinta hover:bg-[#edb45a]"
                : "border-[#8fb4bd] hover:bg-white/10"
            }`}
          >
            Escríbenos
          </a>
        </nav>
      </div>
    </header>
  );
}
