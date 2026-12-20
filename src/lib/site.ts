/**
 * Brand, contact details and social links used across the site.
 * Leave a value as "" until it is real: empty items show "coming soon" instead of a fake link.
 */
export const SITE = {
  name: "Digital Collaborators",
  tagline: "YOUR VISION. OUR DIGITAL EXPERTISE.",
  /** e.g. "hello@yourdomain.com" */
  email: "",
  /** digits only, with country code, e.g. "919876543210" */
  whatsapp: "",
  /** how the number is shown, e.g. "+91 98765 43210" */
  whatsappDisplay: "",
  socials: [
    { label: "Instagram", url: "" },
    { label: "LinkedIn", url: "" },
    { label: "Facebook", url: "" },
    { label: "Behance", url: "" },
  ],
  year: 2026,
};

/** the official full logo (transparent PNG, 2172 × 724): used in the header only */
export const LOGO = "/brand/logo.png";
/** just the D mark, cropped from the official logo (504 × 448): used everywhere else */
export const LOGO_ICON = "/brand/logo-icon.png";
export const LOGO_ICON_ASPECT = 448 / 504; // height / width
