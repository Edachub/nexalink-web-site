/**
 * Single source of truth for site-wide details.
 * ---------------------------------------------------------------------------
 * Values marked `TODO:` are placeholders: they are hidden on the page until
 * replaced. Nothing else in the codebase needs editing for contact info - it
 * all reads from here.
 */

export const site = {
  name: "NexaLink ERP",
  company: "EDAC Multitech",
  tagline: "The manufacturing ERP that connects every department.",
  description:
    "NexaLink ERP connects sales, engineering, purchase, stores, production, quality, accounts and HR in one system - from the first enquiry to dispatch, invoice and ledger. A Windows desktop app and an Android app, both working on the same live data.",

  // Used for canonical URLs, sitemap, Open Graph. TODO: set to the real domain.
  url: "https://www.edacmultitech.com",

  founder: {
    name: "EDAC Multitech",
    legalName: "EDAC Multitech Pvt Ltd",
    blurb:
      "NexaLink is a product of EDAC Multitech Pvt Ltd - an ERP for manufacture, trading, wholesale and distribution, and engineering. It connects sales, purchase, stores, production, quality and accounts on one live platform, so every department works from the same facts.",
    // TODO: set real founder company URL if different from site.url
    url: "https://www.edacmultitech.com",
  },

  /** The brochure PDF and page previews (rendered from the PDF) in public/brochure/. */
  brochure: {
    href: "/brochure/NexaLink-Brochure.pdf",
    fileName: "NexaLink-Brochure.pdf",
    pages: ["/brochure/page-1.webp", "/brochure/page-2.webp", "/brochure/page-3.webp", "/brochure/page-4.webp"],
  },

  logos: {
    nexalink: { src: "/images/nexalink-logo.png", width: 767, height: 226 },
    edac: { src: "/images/edac-logo.jpg", width: 166, height: 147 },
  },

  contact: {
    // From the NexaLink brochure.
    emails: ["bdg1@edacmultitech.com", "bdg2@edacmultitech.com"],
    phones: ["+91 63668 32927", "+91 63669 83015", "+91 63668 32921"],
    address: "TODO: EDAC Multitech, street, city, state, PIN, India",
    hours: "Mon - Sat, 9:30 AM - 6:30 PM IST",
    website: "https://new.edacmultitech.com",
    socials: [
      { label: "LinkedIn", href: "TODO: https://www.linkedin.com/company/edacmultitech" },
      { label: "YouTube", href: "TODO: https://www.youtube.com/@edacmultitech" },
      { label: "Instagram", href: "TODO: https://www.instagram.com/edacmultitech" },
    ],
  },

  nav: [
    { label: "Flow", href: "#flow" },
    { label: "Modules", href: "#modules" },
    { label: "In action", href: "#in-action" },
    { label: "What's new", href: "#updates" },
    { label: "Platform", href: "#platform" },
    { label: "Contact", href: "#contact" },
  ],
} as const;

export type Site = typeof site;

/** Strip the "TODO: " marker used for unfilled placeholders. */
export function field(raw: string): { value: string; pending: boolean } {
  const pending = raw.trim().toLowerCase().startsWith("todo:");
  return { value: pending ? raw.replace(/^\s*todo:\s*/i, "") : raw, pending };
}
