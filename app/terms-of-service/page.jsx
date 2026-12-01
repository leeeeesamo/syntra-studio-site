import LegalDocument from "@/components/LegalDocument";

export const metadata = {
  alternates: {
    canonical: "https://syntradigitalsolutions.us/terms-of-service/",
  },
};

const sections = [
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    content: (
      <p>
        By using this website or engaging Syntra Digital Solutions for services, you agree to these Terms of Service.
        If you do not agree, you should not use the site or proceed with services.
      </p>
    ),
  },
  {
    id: "services",
    title: "Services",
    content: (
      <p>
        Syntra Digital Solutions provides website design, backend systems support, digital infrastructure, and related
        consulting services. Specific deliverables, timelines, and pricing are defined separately through
        proposals, invoices, or written agreements.
      </p>
    ),
  },
  {
    id: "client-obligations",
    title: "Client Responsibilities",
    content: (
      <ul>
        <li>Provide accurate information, content, approvals, and access needed for project completion.</li>
        <li>Review deliverables in a timely manner.</li>
        <li>Ensure submitted content and materials are lawfully owned or licensed.</li>
        <li>Maintain third-party subscriptions or accounts unless otherwise agreed in writing.</li>
      </ul>
    ),
  },
  {
    id: "fees",
    title: "Fees & Payment",
    content: (
      <ul>
        <li>Payment terms are set before work begins.</li>
        <li>Late payment may pause work, support, or launch activities.</li>
        <li>Work product, files, or credentials may be withheld until payment obligations are met.</li>
        <li>Deposits and payments for completed work are generally non-refundable unless otherwise stated.</li>
      </ul>
    ),
  },
  {
    id: "ownership",
    title: "Ownership & Intellectual Property",
    content: (
      <p>
        Upon full payment, clients generally receive rights to final approved deliverables created specifically
        for their project, except for pre-existing methods, frameworks, reusable internal assets, third-party
        tools, or licensed materials, which remain subject to their original ownership or licensing terms.
      </p>
    ),
  },
  {
    id: "third-party",
    title: "Third-Party Services",
    content: (
      <p>
        Syntra Digital Solutions may recommend or work with third-party services such as hosting providers, domain registrars,
        analytics tools, plugins, payment platforms, or software vendors. We are not responsible for outages,
        policy changes, billing issues, or disruptions caused by third-party services.
      </p>
    ),
  },
  {
    id: "warranties",
    title: "No Guarantee of Specific Results",
    content: (
      <p>
        While websites and systems are built with performance and usability in mind, Syntra Digital Solutions does not
        guarantee specific business outcomes such as search rankings, lead volume, conversions, or revenue growth.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of Liability",
    content: (
      <p>
        To the maximum extent permitted by law, Syntra Digital Solutions is not liable for indirect, incidental, special,
        consequential, or business interruption damages, including lost revenue, lost data, or lost profits arising
        from use of this website or related services.
      </p>
    ),
  },
  {
    id: "termination",
    title: "Termination",
    content: (
      <p>
        Either party may end a project or service relationship subject to any active written agreement, payment due,
        and work already completed. Fees for completed work remain payable.
      </p>
    ),
  },
  {
    id: "updates",
    title: "Updates to Terms",
    content: (
      <p>
        These Terms of Service may be updated from time to time. Continued use of the website or services after
        updates are posted indicates acceptance of the revised terms.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalDocument
      badge="Service Terms"
      title="Terms of Service"
      subtitle="The general terms that apply to use of this website and to working with Syntra Digital Solutions."
      sections={sections}
      lastUpdated="Last updated: April 2026"
      cta={{
        heading: "Before starting a project",
        text: "If you want, these site-wide terms can be paired with a client-specific proposal or agreement for scope, pricing, milestones, and deliverables.",
        primary: { href: "/contact", label: "Start a Conversation" },
        secondary: { href: "/policies", label: "Company Policies" },
      }}
    />
  );
}
