import {
  COMPANY_ADDRESS,
  COMPANY_PHONE,
  products,
  WHATSAPP_NUMBER,
} from "@/lib/products";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

export function JsonLd() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: SITE_NAME,
    description:
      "Premium Sri Lankan pickles and red rice flour. Fresh, hygienic, delicious.",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/logo.png`,
    telephone: `+${WHATSAPP_NUMBER}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "465 Mihraj Road",
      addressLocality: "Eravur Patru",
      addressCountry: "LK",
    },
    areaServed: {
      "@type": "Country",
      name: "Sri Lanka",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${WHATSAPP_NUMBER}`,
      contactType: "customer service",
      availableLanguage: ["English", "Tamil", "Sinhala"],
    },
    sameAs: [`https://wa.me/${WHATSAPP_NUMBER}`],
    slogan: SITE_TAGLINE,
  };

  const productList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE_NAME} Products`,
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.name,
        alternateName: product.nameTa,
        description: product.description,
        image: `${SITE_URL}${product.image}`,
        brand: {
          "@type": "Brand",
          name: SITE_NAME,
        },
        offers: {
          "@type": "Offer",
          price: product.price,
          priceCurrency: "LKR",
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/#products`,
        },
        weight: {
          "@type": "QuantitativeValue",
          value: product.weightGrams,
          unitCode: "GRM",
        },
      },
    })),
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Order premium pickles and red rice flour from AF Products via WhatsApp.",
    publisher: {
      "@id": `${SITE_URL}/#business`,
    },
    inLanguage: ["en-LK", "ta-LK"],
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${SITE_URL}/#products`,
      },
    ],
  };

  const schemas = [localBusiness, website, productList, breadcrumb];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
    />
  );
}
