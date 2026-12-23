import type { Metadata } from "next";
import "./site.css";
import { Chrome } from "@/components/site/Chrome";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Why } from "@/components/site/Why";
import { Services } from "@/components/site/Services";
import { Process } from "@/components/site/Process";
import { Packages } from "@/components/site/Packages";
import { Faq } from "@/components/site/Faq";
import { Contact } from "@/components/site/Contact";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";
import { SiteEffects } from "@/components/site/SiteEffects";
import jsonLd from "@/lib/site/jsonld.json";

export const metadata: Metadata = {
  title: "Digital Collaborators — Your Vision. Our Digital Expertise.",
  description:
    "Digital Collaborators is a creative technology and digital growth agency offering website development, branding and graphic design, social media management, digital marketing and SEO, business automation, and e-commerce solutions. Your Vision. Our Digital Expertise.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Digital Collaborators — Your Vision. Our Digital Expertise.",
    description:
      "Website development, branding, social media, digital marketing and SEO, business automation and e-commerce solutions for ambitious businesses.",
    type: "website",
    url: "/",
    siteName: "Digital Collaborators",
    locale: "en_IN",
    images: [{ url: "/opengraph-image", alt: "Digital Collaborators — Creative Technology and Digital Growth Agency" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Collaborators — Your Vision. Our Digital Expertise.",
    description:
      "Website development, branding, social media, digital marketing and SEO, business automation and e-commerce solutions for ambitious businesses.",
    images: ["/opengraph-image"],
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <noscript>
        <style>{`.preloader{display:none!important}#process{min-height:0;padding:96px 0}.pp-scene{display:none}.pp-static{display:block}`}</style>
      </noscript>
      <Chrome />
      <main id="top">
        <Hero />
        <About />
        <Why />
        <Services />
        <Process />
        <Packages />
        <Faq />
        <Contact />
        <FinalCta />
      </main>
      <Footer />
      <SiteEffects />
    </>
  );
}
