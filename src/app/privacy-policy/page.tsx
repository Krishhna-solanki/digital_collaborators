import type { Metadata } from "next";
import { SubPage } from "@/components/SubPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Digital Collaborators",
  description: "How Digital Collaborators handles information shared through this website.",
};

const sections: [string, string][] = [
  [
    "Information you share",
    "When you contact us about a project, you may share your name, contact details and project information. We use this only to respond to your enquiry and discuss working together.",
  ],
  [
    "How the contact form works",
    "The contact form on this website prepares your project brief in your browser and opens WhatsApp or your email app when those contact channels are available. The form itself does not store your details on this website.",
  ],
  [
    "Cookies and analytics",
    "This website does not currently use advertising cookies. If analytics are added later, this policy will be updated to explain what is collected and why.",
  ],
  [
    "Sharing your information",
    "We do not sell your personal information. We only share it when needed to deliver a service you asked for, or when required by law.",
  ],
  [
    "Your choices",
    "You can ask us to update or delete the contact information you shared with us at any time by reaching out through the contact page.",
  ],
];

export default function PrivacyPolicyPage() {
  return (
    <SubPage kicker="LEGAL" title="Privacy Policy" intro={`Last updated ${SITE.year}. This policy explains, in simple words, how ${SITE.name} handles information shared through this website.`}>
      <div className="space-y-10">
        {sections.map(([heading, body]) => (
          <section key={heading}>
            <h2 className="font-display text-2xl font-bold">{heading}</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-lavender">{body}</p>
          </section>
        ))}
      </div>
    </SubPage>
  );
}
