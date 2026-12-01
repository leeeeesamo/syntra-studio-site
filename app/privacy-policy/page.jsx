import LegalDocument from "@/components/LegalDocument";

export const metadata = {
  alternates: {
    canonical: "https://syntradigitalsolutions.us/privacy-policy/",
  },
};

const sections = [
  {
    id: "intro",
    title: "Overview",
    content: (
      <p>
        Syntra Digital Solutions respects your privacy and is committed to handling information responsibly.
        This Privacy Policy explains what information may be collected through this website, how it
        may be used, and how it is protected.
      </p>
    ),
  },
  {
    id: "collect",
    title: "Information We Collect",
    content: (
      <ul>
        <li>Information you provide through contact forms, inquiry forms, or direct communication.</li>
        <li>Basic technical information such as browser type, device information, and usage data.</li>
        <li>Project-related details shared voluntarily during consultations or active work.</li>
      </ul>
    ),
  },
  {
    id: "use",
    title: "How Information Is Used",
    content: (
      <ul>
        <li>To respond to inquiries and provide requested services.</li>
        <li>To communicate about projects, timelines, proposals, and support.</li>
        <li>To improve website functionality, service delivery, and user experience.</li>
        <li>To maintain records related to business operations and client work.</li>
      </ul>
    ),
  },
  {
    id: "sharing",
    title: "Information Sharing",
    content: (
      <p>
        Syntra Digital Solutions does not sell personal information. Information may be shared only when necessary
        to deliver requested services, work with trusted service providers, comply with legal obligations,
        or protect business operations and rights.
      </p>
    ),
  },
  {
    id: "security",
    title: "Data Security",
    content: (
      <p>
        Reasonable administrative, technical, and procedural safeguards are used to protect information.
        However, no online system can guarantee absolute security, and users should avoid sending highly
        sensitive information through unsecured channels unless specifically arranged.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies & Analytics",
    content: (
      <>
        <p>
          This site uses cookies and similar technologies for essential
          functionality, site analytics, and — with your permission —
          advertising measurement.
        </p>
        <p>
          Optional analytics and advertising tools load only after you grant
          consent. Analytics tools such as Google Analytics (GA4) and Ahrefs
          Web Analytics help us understand site traffic and improve
          performance, and operate under Google Consent Mode with storage
          denied by default. When you accept, we also load the Meta Pixel
          (operated by Meta Platforms, Inc.) to measure the effectiveness of
          our advertising and to support ad attribution. The Meta Pixel sets
          cookies and collects information such as pages visited, actions
          taken on the site, and technical device data, which may be used by
          Meta to show relevant ads.
        </p>
        <p>
          When you first visit, a consent banner lets you accept or reject
          non-essential tracking. Your choice is stored in your browser and
          can be changed at any time using the &ldquo;Cookie Preferences&rdquo;
          link in the site footer. Withdrawing consent reloads the page so
          that previously loaded tracking scripts are fully removed, and it
          cannot recall data already collected. You can also manage cookies
          through your browser settings.
        </p>
      </>
    ),
  },
  {
    id: "rights",
    title: "Your Choices",
    content: (
      <p>
        You may request that we update or delete information you have submitted, subject to legal,
        administrative, or contractual obligations that require limited retention.
      </p>
    ),
  },
  {
    id: "updates",
    title: "Updates to This Policy",
    content: (
      <p>
        This Privacy Policy may be updated from time to time. The most current version posted on this site
        will apply.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument
      badge="Privacy & Data Handling"
      title="Privacy Policy"
      subtitle="How Syntra Digital Solutions collects, uses, and protects information shared through this website and during client work."
      sections={sections}
      lastUpdated="Last updated: April 2026"
      cta={{
        heading: "Need clarification?",
        text: "If you have questions about information handling or what data may be collected through this site, please reach out.",
        primary: { href: "/contact", label: "Contact Syntra" },
        secondary: { href: "/terms-of-service", label: "Terms of Service" },
      }}
    />
  );
}
