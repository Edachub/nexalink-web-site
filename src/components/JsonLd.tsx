import { site } from "@/config/site";
import { modules } from "@/config/content";

/**
 * Structured data for search engines: SoftwareApplication + Organization.
 * Rendered as a <script type="application/ld+json"> in <head>.
 */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.founder.legalName,
        url: site.url,
        logo: `${site.url}${site.logos.edac.src}`,
        email: site.contact.emails[0],
        telephone: site.contact.phones,
        description: site.founder.blurb,
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${site.url}/#software`,
        name: site.name,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Enterprise Resource Planning (ERP)",
        operatingSystem: "Windows, Android",
        description: site.description,
        url: site.url,
        publisher: { "@id": `${site.url}/#organization` },
        author: { "@id": `${site.url}/#organization` },
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          priceCurrency: "INR",
          price: "0",
          description: "Contact EDAC Multitech for licensing and pricing.",
        },
        featureList: modules.map((m) => m.name),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
