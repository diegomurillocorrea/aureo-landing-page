export type Logo = { name: string; src: string };

const service = (file: string, name: string): Logo => ({
  name,
  src: `/services/${file}.png`,
});

// Los "Servicio disponible" son logos cuyo nombre falta confirmar.
export const services: Logo[] = [
  service("aes", "AES"),
  service("delsur", "Delsur"),
  service("claro", "Claro"),
  service("tigo", "Tigo"),
  service("movistar", "Movistar"),
  service("digicel", "Digicel"),
  service("sky", "Sky"),
  service("servicio-a-azul", "Servicio disponible"),
  service("seac", "SEAC"),
  service("servicio-flechas-verdes", "Servicio disponible"),
  service("servicio-sol", "Servicio disponible"),
  service("servicio-i-naranja", "Servicio disponible"),
  service("servicio-flor-verde", "Servicio disponible"),
  service("servicio-d-verde", "Servicio disponible"),
  service("credisiman", "CrediSiman"),
  service("omnisport", "Omnisport"),
  service("krediya", "KrediYA"),
  service("belcorp", "Belcorp"),
  service("scentia", "Scentia"),
  service("vogue", "Vogue Corp."),
  service("lecleire", "LêCleire"),
  service("flushing", "Flushing Cosmetics"),
];

export const games: Logo[] = [
  { name: "Roblox", src: "/games/roblox.png" },
  { name: "Free Fire", src: "/games/free-fire.png" },
  { name: "Brawl Stars", src: "/games/brawl-stars.png" },
  { name: "Clash Royale", src: "/games/clash-royale.png" },
];

export const requirements: { title: string; detail?: string }[] = [
  { title: "Tu nombre y tu apellido" },
  {
    title: "El comprobante de la transferencia bancaria",
    detail: "Si pagas por transferencia, sin él no podemos procesar tu pago.",
  },
  {
    title: "Tu recibo",
    detail: "Una foto, o el número de cuenta y el monto.",
  },
];

export const steps = [
  {
    title: "Mándanos tu recibo",
    detail:
      "Con tu nombre, tu apellido y el comprobante de la transferencia bancaria.",
  },
  {
    title: "Nosotros lo pagamos",
    detail:
      "Recibimos efectivo o transferencia bancaria. La cola ya no es tu problema.",
  },
  {
    title: "Te avisamos al WhatsApp",
    detail:
      "Te llega la confirmación con el servicio, el número y el total pagado.",
  },
];

export const fees = [
  { amount: "De $0.50", fee: "$0.25" },
  { amount: "De $1", fee: "$0.50" },
  { amount: "Más de $1 y hasta $50", fee: "$1" },
  { amount: "Más de $50 y hasta $100", fee: "$2" },
  { amount: "Más de $100 y hasta $150", fee: "$3" },
];

export const questions = [
  {
    question: "¿Cuánto cuesta?",
    answer:
      "Pagas el monto de tu recibo más una comisión según la cantidad, desde $0.25. Para un recibo de hasta $50 es de $1 o menos.",
  },
  {
    question: "¿Cómo les entrego el dinero?",
    answer: "En efectivo o por transferencia bancaria, como te quede mejor.",
  },
  {
    question: "¿Cómo sé que mi recibo quedó pagado?",
    answer:
      "Te mandamos la confirmación por WhatsApp con el servicio, el número de cuenta, el monto y la comisión.",
  },
  {
    question: "¿Puedo pagar varios recibos juntos?",
    answer: "Sí. También los de tu familia, o dos cuentas del mismo servicio.",
  },
];
