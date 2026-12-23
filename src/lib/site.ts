/**
 * Brand, contact details and social links used across the site.
 * Leave a value as "" until it is real: empty items show "coming soon" instead of a fake link.
 */
export const SITE = {
  name: "Digital Collaborators",
  tagline: "YOUR VISION. OUR DIGITAL EXPERTISE.",
  /** e.g. "hello@yourdomain.com" */
  email: "digitalcollaboratorsagency@gmail.com",
  /** digits only, with country code, e.g. "919876543210" */
  whatsapp: "918349921209",
  /** how the number is shown, e.g. "+91 98765 43210" */
  whatsappDisplay: "+91 83499 21209",
  socials: [
    { label: "Instagram", url: "" },
    { label: "LinkedIn", url: "https://www.linkedin.com/company/digital-collaborators/" },
    { label: "Facebook", url: "" },
    { label: "Behance", url: "" },
  ],
  year: 2026,
  /** canonical site URL; set NEXT_PUBLIC_SITE_URL when a custom domain is connected */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://digital-collaborators.vercel.app",
};

/** the official full logo with wordmark (transparent SVG, 1772 × 652) */
export const LOGO = "/brand/logo.svg";
/** just the DC mark (transparent SVG, 618 × 478): header, loader, pixel board */
export const LOGO_ICON = "/brand/logo-icon.svg";
export const LOGO_ICON_ASPECT = 478 / 618; // height / width
