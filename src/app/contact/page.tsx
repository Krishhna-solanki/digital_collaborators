import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { SubPage } from "@/components/SubPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact | Digital Collaborators",
  description: "Start a project with Digital Collaborators — websites, branding, social media, SEO and automation.",
};

export default function ContactPage() {
  return (
    <SubPage
      kicker="CONTACT"
      title={
        <>
          Let&apos;s make it <span className="text-gradient">real.</span>
        </>
      }
      intro="Tell us about your project and we will get back with the next steps. Your vision, our digital expertise."
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <ContactForm />
        <aside className="space-y-6 text-sm leading-relaxed text-lavender">
          <div className="rounded-[28px] border border-white/[0.08] bg-white/[0.02] p-6">
            <p className="font-display text-[11px] tracking-[0.3em] text-white">DIRECT CONTACT</p>
            <ul className="mt-4 space-y-2">
              <li>{SITE.email ? <a className="hover:text-orchid" href={`mailto:${SITE.email}`}>{SITE.email}</a> : "Email — coming soon"}</li>
              <li>
                {SITE.whatsapp ? (
                  <a className="hover:text-orchid" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer">
                    WhatsApp {SITE.whatsappDisplay}
                  </a>
                ) : (
                  "WhatsApp — coming soon"
                )}
              </li>
            </ul>
          </div>
          <div className="rounded-[28px] border border-white/[0.08] bg-white/[0.02] p-6">
            <p className="font-display text-[11px] tracking-[0.3em] text-white">WHAT HAPPENS NEXT</p>
            <ol className="mt-4 list-decimal space-y-2 pl-5">
              <li>We review your brief and goals.</li>
              <li>We suggest the right service package and timeline.</li>
              <li>We design, build and launch — together.</li>
            </ol>
          </div>
        </aside>
      </div>
    </SubPage>
  );
}
