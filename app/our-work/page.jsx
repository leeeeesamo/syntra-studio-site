import Link from "next/link";
import Image from "next/image";
import PageContainer from "@/components/PageContainer";
import MiniHero from "@/components/MiniHero";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Our Work | Syntra Digital Solutions",
  description:
    "Explore how Syntra Digital Solutions helps businesses strengthen their online presence, improve their digital operations, and build technology they can rely on.",
  openGraph: {
    title: "Our Work | Syntra Digital Solutions",
    description:
      "Real client projects — websites and systems built for service businesses.",
    url: "https://syntradigitalsolutions.us/our-work",
  },
  alternates: {
    canonical: "https://syntradigitalsolutions.us/our-work/",
  },
};

export default function OurWorkPage() {
  return (
    <PageContainer>
      <main className="overflow-hidden">
        <MiniHero
          variant="network"
          title="Real businesses. Practical solutions."
          accent="Practical solutions."
          breakBefore="Practical solutions."
          subtitle="Explore how Syntra Digital Solutions helps businesses strengthen their online presence, improve their digital operations, and build technology they can rely on."
          position="center 55%"
        />

        {/* Intro */}
        <section className="py-14 md:py-20">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-300 mb-4">
                Selected work
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-6">
                Projects we&apos;re proud of
              </h2>
              <p className="text-slate-400 text-base md:text-[1.0625rem] leading-relaxed">
                Every project below is a real client engagement — designed around how
                the business actually works, not around templates.
              </p>
            </div>
          </div>
        </section>

        {/* Project cards */}
        <section className="pb-14 md:pb-20 section-alt border-t border-slate-800/50">
          <div className="container">
            <div className="grid gap-8 max-w-5xl mx-auto">
              {projects.map((project) => (
                <article
                  key={project.slug}
                  className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/10"
                >
                  <div className="grid lg:grid-cols-2">
                    {/* Screenshot */}
                    <Link
                      href={project.caseStudyHref}
                      className="relative block aspect-[16/10] lg:aspect-auto lg:min-h-[320px] overflow-hidden bg-[#0B1020]"
                      aria-label={`View ${project.name} case study`}
                    >
                      <Image
                        src={project.screenshot}
                        alt={`${project.name} website`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </Link>

                    {/* Details */}
                    <div className="flex flex-col justify-center p-6 sm:p-10">
                      <p className="text-xs font-semibold uppercase tracking-wider text-blue-300 mb-3">
                        {project.industry}
                      </p>
                      <h3 className="text-lg sm:text-xl font-semibold text-white mb-4">
                        {project.name}
                      </h3>
                      <p className="text-slate-400 text-base leading-relaxed mb-6">
                        {project.summary}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                        <Link
                          href={project.caseStudyHref}
                          className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm font-semibold"
                        >
                          View case study
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                        <a
                          href={project.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors text-sm"
                        >
                          {project.websiteLabel}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-14 md:py-20 border-t border-slate-800/50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-4">
              Your project could be next
            </h2>
            <p className="text-slate-400 text-base md:text-[1.0625rem] mb-10">
              Start with a free website review to see where you stand — or get in
              touch to talk about what you need.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/website-check/" className="btn-primary">
                Get Free Website Review
              </Link>
              <Link
                href="/contact"
                className="text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium"
              >
                Or get in touch &rarr;
              </Link>
            </div>
          </div>
        </section>
      </main>
    </PageContainer>
  );
}
