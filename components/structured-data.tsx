import { questions } from "@/lib/content";
import { getServicesSnapshot } from "@/lib/services";
import { seo, site, siteUrl } from "@/lib/site";

/** Datos que leen los buscadores: quién es Aureo, qué paga y sus preguntas. */
export async function StructuredData() {
  const { bills } = await getServicesSnapshot();
  const home = siteUrl.href;
  const organization = `${home}#aureo`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organization,
        name: "Aureo",
        url: home,
        logo: new URL("/icons/icon-512.png", siteUrl).href,
        description: seo.description,
        areaServed: { "@type": "Country", name: "El Salvador" },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: `+${site.whatsapp}`,
          availableLanguage: "es",
        },
      },
      {
        "@type": "WebSite",
        name: "Aureo",
        url: home,
        inLanguage: "es-SV",
        publisher: { "@id": organization },
      },
      {
        "@type": "Service",
        name: "Pago de recibos por WhatsApp",
        serviceType: "Pago de recibos",
        provider: { "@id": organization },
        areaServed: { "@type": "Country", name: "El Salvador" },
        ...(bills.length > 0 && {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Recibos que puedes pagar",
            itemListElement: bills.map(({ name }) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: `Pago de recibo ${name}` },
            })),
          },
        }),
      },
      {
        "@type": "FAQPage",
        mainEntity: questions.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
