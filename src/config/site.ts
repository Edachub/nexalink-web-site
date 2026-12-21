/**
 * Single source of truth for site-wide details.
 * ---------------------------------------------------------------------------
 * TODO: Replace every value marked `TODO` with real EDAC Multitech details
 * before going live. Nothing else in the codebase needs editing for contact
 * info - it all reads from here (the brochure too: run `npm run brochure`
 * again after changing these).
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
    blurb:
      "NexaLink ERP is designed, built and supported by EDAC Multitech - a team that combines hands-on manufacturing experience with modern software engineering, so the ERP fits the way factories actually run.",
    // TODO: set real founder company URL if different from site.url
    url: "https://www.edacmultitech.com",
  },

  brochure: {
    href: "/brochure/NexaLink-ERP-Brochure.pdf",
    fileName: "NexaLink-ERP-Brochure.pdf",
  },

  contact: {
    email: "TODO: info@edacmultitech.com",
    phone: "TODO: +91 00000 00000",
    address: "TODO: EDAC Multitech, street, city, state, PIN, India",
    hours: "Mon - Sat, 9:30 AM - 6:30 PM IST",
    website: "TODO: https://www.edacmultitech.com",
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
