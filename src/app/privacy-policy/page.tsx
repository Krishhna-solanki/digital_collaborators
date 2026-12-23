import type { Metadata } from "next";
import "../site.css";
import { LegalPage } from "@/components/site/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Digital Collaborators handles information shared through this website.",
  alternates: { canonical: "/privacy-policy" },
};

const sections: [string, string][] = [
  ["What we collect", "When you contact Digital Collaborators through this website, we only receive the details you choose to send us: your name, business name, email address, phone number, services required and project description."],
  ["How the contact form works", "When you submit the enquiry form, your details are sent through Google Apps Script directly to our inbox at digitalcollaboratorsagency@gmail.com. No email app opens on your device, and this website does not store form submissions."],
  ["How we use it", "We use your details solely to respond to your enquiry, prepare a quote and deliver services you engage us for. We do not sell your personal information."],
  ["Storage and sharing", "Enquiries we receive are kept for business correspondence. We share information only with service providers needed to deliver your project, or where required by law."],
  ["Cookies and analytics", "This website does not currently use advertising cookies. If analytics are added later, this policy will be updated to explain what is collected and why."],
  ["Your choices", "You may ask us at any time to update or delete the personal information we hold about you by emailing digitalcollaboratorsagency@gmail.com or calling +91 83499 21209."],
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" intro="Last updated 2026. This policy explains, in simple words, how Digital Collaborators handles information shared through this website.">
      {sections.map(([heading, body]) => (
        <section key={heading}><h2>{heading}</h2><p>{body}</p></section>
      ))}
    </LegalPage>
  );
}
