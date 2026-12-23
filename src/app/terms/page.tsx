import type { Metadata } from "next";
import "../site.css";
import { LegalPage } from "@/components/site/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms for using the Digital Collaborators website and starting a project with us.",
  alternates: { canonical: "/terms" },
};

const sections: [string, string][] = [
  ["About this website", "This website presents the services of Digital Collaborators, a creative technology and digital growth agency: website development, branding and graphic design, social media management, digital marketing and SEO, business automation and e-commerce solutions. Content here is for general information about our services."],
  ["Services and quotes", "Every project is scoped and quoted individually. Sending an enquiry does not create a contract; scope, pricing, timelines and deliverables are agreed in writing before any project begins."],
  ["Client responsibilities", "You agree to provide accurate information, content and feedback in a timely manner so we can deliver your project to schedule."],
  ["Intellectual property", "On full payment, the final deliverables created for your project belong to you. The Digital Collaborators name, logo and website content belong to Digital Collaborators."],
  ["Liability", "We deliver services with reasonable care and skill. To the extent permitted by law, our liability is limited to the fees paid for the relevant project."],
  ["External links", "Links to external websites are provided for convenience. We are not responsible for the content or privacy practices of those websites."],
  ["Contact", "Questions about these terms: digitalcollaboratorsagency@gmail.com · +91 83499 21209."],
];

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" intro="Last updated 2026. Please read these simple terms before using this website or starting a project with Digital Collaborators.">
      {sections.map(([heading, body]) => (
        <section key={heading}><h2>{heading}</h2><p>{body}</p></section>
      ))}
    </LegalPage>
  );
}
