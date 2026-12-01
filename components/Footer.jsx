// components/Footer.jsx
import Link from "next/link";
import { Facebook, Linkedin, Instagram } from "lucide-react";
import { OpenCookieSettings } from "@/components/CookieConsent";

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61573469878959",
    icon: Facebook,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/syntra-digital-services/",
    icon: Linkedin,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/syntradigitalsolutions/",
    icon: Instagram,
  },
];

export default function Footer() {
  return (
    <footer className="w-full mt-20 border-t border-[var(--syntra-border-soft)] bg-black/20 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 py-14 text-sm text-[var(--syntra-text-muted)]">
        {/* subtle premium divider */}
        <div className="mb-12 h-px w-full bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-12 text-center sm:text-left">
          {/* Company */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[var(--syntra-text-main)]">
              Company
            </p>
            <nav className="mt-5 flex flex-col items-center sm:items-start gap-3 text-sm">
              <Link href="/" className="transition-colors hover:text-white">Home</Link>
              <Link href="/about" className="transition-colors hover:text-white">About</Link>
              <Link href="/services" className="transition-colors hover:text-white">Services</Link>
              <Link href="/our-work" className="transition-colors hover:text-white">Our Work</Link>
              <Link href="/pricing" className="transition-colors hover:text-white">Pricing</Link>
              <Link href="/contact" className="transition-colors hover:text-white">Contact</Link>
            </nav>
          </div>

          {/* Resources */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[var(--syntra-text-main)]">
              Resources
            </p>
            <nav className="mt-5 flex flex-col items-center sm:items-start gap-3 text-sm">
              <Link href="/work-with-us" className="transition-colors hover:text-white">How We Work</Link>
              <Link href="/case-studies/saxon" className="transition-colors hover:text-white">Case Studies</Link>
              <Link href="/website-check/" className="transition-colors hover:text-white">Free Website Review</Link>
              <Link href="/faq" className="transition-colors hover:text-white">FAQ</Link>
              <a
                href="https://wa.me/12054736785"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                WhatsApp
              </a>
              <a
                href="https://leeeeesamo.github.io/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                My Portfolio
              </a>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[var(--syntra-text-main)]">
              Legal
            </p>
            <nav className="mt-5 flex flex-col items-center sm:items-start gap-3 text-sm">
              <Link href="/policies" className="transition-colors hover:text-white">Company Policies</Link>
              <Link href="/privacy-policy" className="transition-colors hover:text-white">Privacy Policy</Link>
              <Link href="/terms-of-service" className="transition-colors hover:text-white">Terms of Service</Link>
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center gap-5 border-t border-[var(--syntra-border-soft)] pt-8">
          <div className="flex items-center gap-6">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--syntra-text-muted)] transition-colors hover:text-white"
                aria-label={`Syntra Digital Solutions on ${label}`}
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
          <p className="text-xs text-[var(--syntra-text-muted)]">
            &copy; {new Date().getFullYear()} Syntra Digital Solutions. All rights reserved.{" "}
            <OpenCookieSettings />
          </p>
        </div>
      </div>
    </footer>
  );
}