import type { ReactNode } from "react";

const variants = {
  ambar: "bg-ambar text-tinta hover:bg-[#edb45a]",
  tinta: "bg-tinta text-crema hover:bg-[#22505f]",
  borde: "border-[1.5px] border-[#8fb4bd] text-crema hover:bg-white/10",
  blanco: "bg-white text-tinta hover:bg-bruma",
};

type Props = {
  href: string;
  variant: keyof typeof variants;
  whatsapp?: boolean;
  children: ReactNode;
};

export function ButtonLink({ href, variant, whatsapp, children }: Props) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`group inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full px-7 text-[17px] font-semibold transition-[background-color,scale] duration-200 hover:scale-[1.04] active:scale-[0.97] ${variants[variant]}`}
    >
      {whatsapp && <ChatIcon />}
      {children}
    </a>
  );
}

function ChatIcon() {
  return (
    <svg
      aria-hidden="true"
      className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    >
      <path d="M4 20l1.3-4.2A8.5 8.5 0 1 1 8.4 19z" />
    </svg>
  );
}
