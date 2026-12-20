import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Digital Collaborators | Creative Technology & Digital Growth Studio",
  description:
    "Digital Collaborators helps businesses build a powerful digital presence through creative design, modern websites, branding and smart technology.",
  icons: { icon: "/brand/logo-icon.svg", shortcut: "/brand/logo-icon.svg" },
  openGraph: {
    title: "Digital Collaborators | Your Vision. Our Digital Expertise.",
    description:
      "Creative design, modern websites, branding and smart technology for growing businesses.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000c3e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} antialiased`}>
      <body className="min-h-screen bg-obsidian text-white">{children}</body>
    </html>
  );
}
