import Link from "next/link";
import Image from "next/image";
import PageContainer from "@/components/PageContainer";
import MiniHero from "@/components/MiniHero";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

// Reusable editorial case-study layout.
// All content must be verified project information — no invented metrics.

function MetaItem({ label, children }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wider text-blue-300/80 mb-1">
        {label}
      </dt>
      <dd className="text-slate-200 text-sm sm:text-base">{children}</dd>
    </div>
  );
}

export default function CaseStudyPage({ project, content }) {
  const { overview, challenge, approach, features = [], results } = content;

  return (
    <PageContainer>
      <main className="overflow-hidden">
        {/* Hero */}
        <MiniHero
          variant="network"
          badge="Case Study"
          title={project.name}
          subtitle={project.tagline}
          position="center 62%"
        />

        {/* Project meta */}
        <section className="border-b border-slate-800/50 bg-[#0B1020]">
          <div className="container">
            <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8">
              <MetaItem label="Industry">{project.industry}</MetaItem>
              {project.location && <MetaItem label="Location">{project.location}</MetaItem>}
              <MetaItem label="Services">
                <a
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-blue-300 hover:text-blue-200 transition-colors"
                >
                  {project.websiteLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </MetaItem>
              <MetaItem label="Scope">
                <Link href="/our-work/" className="text-blue-300 hover:text-blue-200 transition-colors">
                  View all projects
                </Link>
              </MetaItem>
            </dl>
          </div>
        </section>

        {/* Overview — editorial two-column */}
        <section className="py-14 md:py-20">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-300 mb-3">
                  Overview
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold text-white leading-tight">
                  {project.name}
                </h2>
              </div>
              <div className="max-w-[44rem] space-y-5 text-slate-300 text-base md:text-[1.0625rem] leading-relaxed">
                {overview.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Challenge */}
        <section className="py-14 md:py-20 section-alt border-t border-slate-800/50">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-300 mb-3">
                  The challenge
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold text-white leading-tight">
                  What they needed
                </h2>
              </div>
              <div className="max-w-[44rem] space-y-5 text-slate-300 text-base md:text-[1.0625rem] leading-relaxed">
                {challenge.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Approach / solution */}
        <section className="py-14 md:py-20">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-300 mb-3">
                  Our approach
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold text-white leading-tight">
                  What we built
                </h2>
              </div>
              <div className="max-w-[44rem] space-y-5 text-slate-300 text-base md:text-[1.0625rem] leading-relaxed">
                {approach.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Delivered features */}
        {features.length > 0 && (
          <section className="py-14 md:py-20 section-alt border-t border-slate-800/50">
            <div className="container">
              <div className="max-w-3xl mx-auto text-center mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-4">
                  What&apos;s included
                </h2>
                <p className="text-slate-400 text-base md:text-[1.0625rem]">
                  Key features delivered as part of this project.
                </p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
                {features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 rounded-xl border border-slate-700/60 bg-slate-900/60 p-5"
                  >
                    <span className="text-blue-400 mt-0.5 flex-shrink-0">&#10003;</span>
                    <span className="text-slate-300 text-sm sm:text-base leading-relaxed">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Results — only render verified outcomes */}
        {results && results.length > 0 && (
          <section className="py-14 md:py-20">
            <div className="container">
              <div className="max-w-3xl mx-auto text-center mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-4">
                  The outcome
                </h2>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 max-w-4xl mx-auto">
                {results.map((r) => (
                  <li
                    key={r}
                    className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-6 text-slate-200 text-base leading-relaxed"
                  >
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Screenshots */}
        {project.screenshots && project.screenshots.length > 0 && (
          <section className="py-14 md:py-20 section-alt border-t border-slate-800/50">
            <div className="container">
              <div className="max-w-3xl mx-auto text-center mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-4">
                  Take a look
                </h2>
                <p className="text-slate-400 text-base md:text-[1.0625rem]">
                  Screenshots from the live {project.name} website.
                </p>
              </div>
              <div className="grid gap-6 max-w-5xl mx-auto">
                {project.screenshots.map((shot) => (
                  <figure
                    key={shot.src}
                    className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900"
                  >
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={1440}
                      height={900}
                      className="w-full h-auto"
                      sizes="(max-width: 1024px) 100vw, 1024px"
                    />
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Testimonial — approved verbatim only */}
        {project.testimonial && (
          <section className="py-14 md:py-20 border-t border-slate-800/50">
            <div className="max-w-[44rem] mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <p className="text-xs sm:text-sm uppercase tracking-wider text-blue-300 mb-8">
                Client feedback
              </p>
              <blockquote className="text-xl sm:text-2xl text-slate-200 leading-relaxed font-light italic mb-6">
                &ldquo;{project.testimonial.quote}&rdquo;
              </blockquote>
              <p className="text-slate-400 text-sm font-medium">
                &mdash; {project.testimonial.author}
              </p>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-14 md:py-20 section-alt border-t border-slate-800/50">
          <div className="max-w-[44rem] mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-4">
              Want results like this?
            </h2>
            <p className="text-slate-400 text-base md:text-[1.0625rem] mb-10">
              Start with a free website review or get in touch to talk about your goals.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/website-check/" className="btn-primary">
                Get Free Website Review
              </Link>
              <Link
                href="/our-work/"
                className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Our Work
              </Link>
            </div>
          </div>
        </section>
      </main>
    </PageContainer>
  );
}
