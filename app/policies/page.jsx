import LegalDocument from "@/components/LegalDocument";

export const metadata = {
  title: "Company Policies | Syntra Digital Solutions",
  description:
    "How Syntra Digital Solutions works with clients — covering service terms, payments, project scope, confidentiality, and expectations.",
  alternates: {
    canonical: "https://syntradigitalsolutions.us/policies/",
  },
};

const sections = [
  {
    id: "how-we-work",
    title: "How We Work",
    body: (
      <>
        <p>
          Syntra Digital Solutions builds websites and systems that help businesses communicate clearly,
          run more efficiently, and grow with confidence. Every project starts with a conversation
          about your goals, followed by a clear plan so you always know what to expect.
        </p>
        <p>
          The policies below outline how we keep things organized, transparent, and fair for
          both sides throughout the process.
        </p>
      </>
    ),
  },
  {
    id: "service-terms",
    title: "Service Terms",
    body: (
      <>
        <p>
          All services are tailored to each client. Before work begins, we define the project
          scope, timeline, and deliverables so expectations are clear from the start.
        </p>
        <p>
          Work outside the original agreement may require a revised estimate or a separate
          project phase.
        </p>
        <p>
          Either party may end a project at any time with written notice. If a project is
          ended early, any work completed up to that point will be billed accordingly.
          Deposits are non-refundable once work has begun.
        </p>
      </>
    ),
  },
  {
    id: "payment-billing",
    title: "Payment & Billing",
    body: (
      <>
        <p>
          Payment terms are outlined before any project begins. Here is how billing
          typically works:
        </p>
        <ul>
          <li>A deposit may be required to secure your project start date.</li>
          <li>Remaining balances are invoiced at agreed milestones or upon completion.</li>
          <li>Invoices are due within the timeframe stated on the invoice.</li>
          <li>Late payments may result in paused work until the balance is resolved.</li>
        </ul>
      </>
    ),
  },
  {
    id: "scope-revisions",
    title: "Project Scope & Revisions",
    body: (
      <>
        <p>
          Every project includes a clearly defined scope of work. We want you to be happy
          with the result, and revisions are a normal part of the process.
        </p>
        <ul>
          <li>Revisions included in your project will be specified in the original agreement.</li>
          <li>Additional revisions or requests beyond the agreed scope may be quoted separately.</li>
          <li>Significant direction changes after approval may require a new project phase.</li>
        </ul>
        <p>
          If something comes up during the project, we will always discuss it with you before
          any additional work or cost is applied.
        </p>
      </>
    ),
  },
  {
    id: "client-responsibilities",
    title: "Client Responsibilities",
    body: (
      <>
        <p>
          A smooth project depends on good communication from both sides. To help us deliver
          on time and on target, we ask that clients:
        </p>
        <ul>
          <li>Provide content, assets, and requirements as agreed upon</li>
          <li>Respond to questions and feedback requests in a timely manner</li>
          <li>Review and approve deliverables within the agreed timeline</li>
        </ul>
        <p>
          Delays in communication or approvals may shift the project timeline. We will always
          keep you informed if that happens.
        </p>
      </>
    ),
  },
  {
    id: "data-security-confidentiality",
    title: "Data, Security & Confidentiality",
    body: (
      <>
        <p>
          We take the security of your information seriously. Any client data, credentials,
          or project materials shared with us are treated as confidential and will never be
          disclosed without your permission.
        </p>
        <p>
          Syntra Digital Solutions follows best practices to protect client data and systems during
          every engagement. That said, clients are responsible for:
        </p>
        <ul>
          <li>Maintaining secure access credentials on their end</li>
          <li>Keeping backups of critical data where applicable</li>
        </ul>
        <p>
          If you have specific security requirements, let us know and we will accommodate
          them wherever possible.
        </p>
      </>
    ),
  },
  {
    id: "expectations-limitations",
    title: "Expectations & Limitations",
    body: (
      <>
        <p>
          We put real care into every project and stand behind our work. However, there are
          a few things worth noting:
        </p>
        <ul>
          <li>We cannot guarantee specific business outcomes such as revenue, traffic, or rankings.</li>
          <li>Third-party platforms (hosting providers, APIs, integrations) operate outside our control and may experience their own downtime or changes.</li>
          <li>We are not responsible for data loss caused by external factors beyond the scope of our work.</li>
        </ul>
        <p>
          Our goal is always to deliver work that makes a measurable difference for your
          business — and we are transparent about what is and is not within our control.
        </p>
      </>
    ),
  },
];

export default function PoliciesPage() {
  return (
    <LegalDocument
      badge="Reliable by Design"
      title="Company Policies"
      subtitle="How we work with clients — clear expectations, fair terms, and a straightforward process from start to finish."
      sections={sections}
      lastUpdated="Last updated: April 2026"
      cta={{
        heading: "Questions about these policies?",
        text: "If anything is unclear, reach out and we will walk through scope, process, and what to expect.",
        primary: { href: "/contact", label: "Contact Syntra" },
        secondary: { href: "/privacy-policy", label: "Privacy Policy" },
      }}
    />
  );
}
