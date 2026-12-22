import { Footer } from "@/components/Footer";
import { Loader } from "@/components/Loader";
import { Navbar } from "@/components/Navbar";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { BrandIntro } from "@/components/sections/BrandIntro";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Process } from "@/components/sections/Process";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { ContactSection, Marquee, Packages, ScrollProgress } from "@/components/sections/Premium";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <BrandIntro />
        <Services />
        <Projects />
        <About />
        <Process />
        <Packages />
        <Faq />
        <ContactSection />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
