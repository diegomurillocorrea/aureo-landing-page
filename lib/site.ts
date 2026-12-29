/** Datos del negocio. Es lo único que hay que editar para publicar. */
export const site = {
  /** Número de WhatsApp con código de país, solo dígitos. Ej.: "50370001234" */
  whatsapp: "50375287675",
  /** Dirección de Aureo Games. Mientras esté vacía, su botón no se muestra. */
  gamesUrl: "",
};

const WHATSAPP_MESSAGE = [
  "Hola, quiero pagar un recibo.",
  "Mi nombre y apellido: ",
  "Servicio: ",
  "Número de cuenta: ",
  "Monto: ",
  "(Adjunto el comprobante si pago por transferencia)",
].join("\n");

/** Abre el chat con el mensaje listo; sin número configurado, baja al cierre. */
export const whatsappHref = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
  : "#pagar";

/** "50370001234" → "+503 7000 1234" */
export const whatsappLabel = site.whatsapp
  ? site.whatsapp.replace(/^503(\d{4})(\d{4})$/, "+503 $1 $2")
  : "[TU NÚMERO DE WHATSAPP]";
