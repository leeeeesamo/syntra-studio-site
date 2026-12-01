// Centralized portfolio/project data source.
// Add new client projects here — /our-work and case-study pages read from this file.
// Only include projects with verified information and approved publication.

export const projects = [
  {
    slug: "saxon",
    name: "Saxon Performance Automotive",
    industry: "Mobile automotive service & diagnostics",
    location: "Birmingham, Alabama",
    website: "https://www.saxonperformanceautomotive.com/",
    websiteLabel: "saxonperformanceautomotive.com",
    tagline:
      "A professional multi-page website for a mobile automotive service business",
    summary:
      "A clean, multi-page website for a mobile mechanic and diagnostic service — built to explain services clearly and turn visitors into booked appointments.",
    services: [
      "Custom website design & development",
      "Service and service-area pages",
      "Contact and appointment request forms",
      "FAQ content for common customer questions",
      "Responsive desktop and mobile layouts",
      "Foundational on-page SEO",
    ],
    screenshot: "/portfolio/saxon-home.webp",
    screenshots: [
      { src: "/portfolio/saxon-home.webp", alt: "Saxon Performance Automotive homepage" },
      { src: "/portfolio/saxon-about.webp", alt: "Saxon Performance Automotive about page" },
      { src: "/portfolio/saxon-services.webp", alt: "Saxon Performance Automotive services page" },
    ],
    testimonial: {
      quote:
        "Working with Syntra Digital Solutions was one of the best decisions we made. They turned our vision into a clean, professional site that’s already bringing in new customers.",
      author: "Saxon Performance Automotive",
    },
    caseStudyHref: "/case-studies/saxon/",
    status: "published",
  },
  // NOTE: Wheeler Wrecker Service and Veloce Logistics are pending —
  // verified project details, live website access, screenshots and
  // publication approval are required before adding entries here.
];
