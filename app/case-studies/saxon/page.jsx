import CaseStudyPage from "@/components/CaseStudyPage";
import { projects } from "@/lib/projects";

const project = projects.find((p) => p.slug === "saxon");

export const metadata = {
  title: "Saxon Performance Automotive — Case Study | Syntra Digital Solutions",
  description:
    "How Syntra Digital Solutions helped Saxon Performance Automotive build a clean, professional website that brings in new customers.",
  openGraph: {
    title: "Saxon Performance Automotive — Case Study | Syntra Digital Solutions",
    description:
      "From a basic presence to a lead-generating website. A real client project by Syntra Digital Solutions.",
    url: "https://syntradigitalsolutions.us/case-studies/saxon",
  },
  alternates: {
    canonical: "https://syntradigitalsolutions.us/case-studies/saxon/",
  },
};

const content = {
  overview: [
    "Saxon Performance Automotive is a mobile mechanic and diagnostic service based in Birmingham, Alabama, serving drivers at home, work, and roadside. Like many mobile service businesses, they needed a website that did more than exist — it needed to explain their services clearly, build trust quickly, and make it effortless for visitors to request an appointment.",
    "Syntra Digital Solutions designed and built a complete multi-page website structured around how customers actually choose a mobile mechanic: what services are offered, where the business operates, and how to get in touch.",
  ],
  challenge: [
    "A basic online presence doesn’t work hard for a service business. Potential customers need to understand what Saxon Performance Automotive does, confirm they serve their area, and feel confident reaching out — all within a few minutes.",
    "The previous setup didn’t present services clearly or give visitors a simple path to take action, which meant missed opportunities from people who were ready to book.",
  ],
  approach: [
    "We designed a clean, professional site organized around the customer’s decision process: a strong homepage that explains the service, dedicated pages for services and service areas, an about page that builds credibility, and a contact page with a straightforward request form.",
    "Every page is responsive, so the experience works just as well on a phone — where most mobile-service customers will find them — as it does on desktop. Clear calls to action and click-to-call contact options keep the path from browsing to booking short.",
  ],
  features: project.services,
  results: [
    "A professional, easy-to-navigate website that clearly presents services and service areas",
    "Simple, direct paths for visitors to call or request service",
    "FAQ and informational content that answers common questions before customers reach out",
    "A credible online presence that supports the business’s growth — the client reports the new site is already bringing in new customers",
  ],
};

export default function SaxonCaseStudyPage() {
  return <CaseStudyPage project={project} content={content} />;
}
