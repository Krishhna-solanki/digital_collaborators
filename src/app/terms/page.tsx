import type { Metadata } from "next";
import { SubPage } from "@/components/SubPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions | Digital Collaborators",
  description: "Terms for using the Digital Collaborators website and starting a project with us.",
};

const sections: [string, string][] = [
  [
    "About this website",
    `This website presents the services of ${SITE.name}, a creative technology and digital growth studio. Content here is for general information about our work.`,
  ],
  [
    "Demo projects",
    "Projects marked as demo are concept examples created to show our design and development approach. They are not presented as completed client work.",
  ],
  [
    "Starting a project",
    "Sending a project brief does not create a contract. Scope, pricing, timelines and deliverables are agreed in writing before any project begins.",
  ],
  [
    "Intellectual property",
    "The Digital Collaborators name, logo and website content belong to Digital Collaborators. Client work and final deliverables are handled as agreed in each project contract.",
  ],
  [
    "External links",
    "Links to external websites are provided for convenience. We are not responsible for the content or privacy practices of those websites.",
  ],
];

export default function TermsPage() {
  return (
    <SubPage kicker="LEGAL" title="Terms & Conditions" intro={`Last updated ${SITE.year}. Please read these simple terms before using this website or starting a project with ${SITE.name}.`}>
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
