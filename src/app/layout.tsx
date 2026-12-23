import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], weight: ["500", "600", "700", "800"], display: "swap" });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: ["400", "600", "700"], display: "swap" });

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Digital Collaborators | Creative Technology & Digital Growth Studio",
    template: "%s | Digital Collaborators",
  },
  description:
    "Digital Collaborators helps businesses build a powerful digital presence through creative design, modern websites, branding and smart technology.",
  alternates: { canonical: "/" },
  icons: { icon: "/brand/logo-icon.svg", shortcut: "/brand/logo-icon.svg" },
  openGraph: {
    title: "Digital Collaborators | Your Vision. Our Digital Expertise.",
    description:
      "Creative design, modern websites, branding and smart technology for growing businesses.",
    type: "website",
    url: "/",
    siteName: "Digital Collaborators",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Collaborators | Your Vision. Our Digital Expertise.",
    description:
      "Creative design, modern websites, branding and smart technology for growing businesses.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#000c3e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${bricolage.variable} ${manrope.variable} ${jetbrains.variable} antialiased`}>
      <body className="min-h-screen bg-obsidian text-white">{children}</body>
    </html>
  );
}
