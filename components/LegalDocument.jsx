import Link from "next/link";
import MiniHero from "@/components/MiniHero";
import PageContainer from "@/components/PageContainer";

// Reusable corporate legal-document layout.
// Renders a compact interior hero, sticky table of contents (desktop) /
// collapsible TOC (mobile), and a single-column document with subtle
// dividers — no per-section cards. All legal wording lives in the page's
// `sections` data and is rendered verbatim.

export default function LegalDocument({
  badge,
  title,
  subtitle,
  sections = [],
  lastUpdated,
  cta,
}) {
  return (
    <PageContainer>
      <main className="overflow-hidden">
        <MiniHero
          variant="network"
          compact
          badge={badge}
          title={title}
          subtitle={subtitle}
          position="center 75%"
        />

        <section className="py-12 md:py-16">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-14">
              {/* Table of contents — sticky on desktop */}
              <aside className="hidden lg:block">
                <nav
                  aria-label="Table of contents"
                  className="sticky top-28 flex flex-col gap-1 border-l border-slate-800 pl-5"
                >
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    On this page
                  </p>
                  {sections.map((section, i) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="py-1.5 text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      <span className="mr-2 text-blue-400/60">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {section.title}
                    </a>
                  ))}
                </nav>
              </aside>

              {/* Mobile collapsible TOC */}
              <details className="lg:hidden rounded-xl border border-slate-700/60 bg-slate-900/60 px-5 py-4">
                <summary className="cursor-pointer text-sm font-semibold text-white">
                  On this page
                </summary>
                <nav aria-label="Table of contents" className="mt-3 flex flex-col gap-1">
                  {sections.map((section, i) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="py-2 text-sm text-slate-400 transition-colors hover:text-white border-b border-slate-800/60 last:border-b-0"
                    >
                      <span className="mr-2 text-blue-400/60">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {section.title}
                    </a>
                  ))}
                </nav>
              </details>

              {/* Document */}
              <article className="legal-doc max-w-[44rem]">
                {sections.map((section, i) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-28 border-t border-slate-800/60 py-10 first:border-t-0 first:pt-0"
                  >
                    <h2 className="mb-5 flex items-baseline gap-3 text-xl sm:text-2xl font-semibold text-white">
                      <span className="text-sm font-medium text-blue-400/70">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {section.title}
                    </h2>
                    <div className="space-y-4 text-slate-300 text-base md:text-[1.0625rem] leading-relaxed">
                      {section.body ?? section.content}
                    </div>
                  </section>
                ))}

                {/* Contact / clarification CTA */}
                {cta && (
                  <div className="mt-4 border-t border-slate-800/60 pt-10">
                    <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
                      {cta.heading}
                    </h2>
                    <p className="text-slate-400 text-base md:text-[1.0625rem] leading-relaxed mb-6 max-w-2xl">
                      {cta.text}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <Link href={cta.primary.href} className="btn-primary">
                        {cta.primary.label}
                      </Link>
                      <Link href={cta.secondary.href} className="btn-outline">
                        {cta.secondary.label}
                      </Link>
                    </div>
                    {lastUpdated && (
                      <p className="mt-8 text-sm text-slate-400">{lastUpdated}</p>
                    )}
                  </div>
                )}
              </article>
            </div>
          </div>
        </section>
      </main>
    </PageContainer>
  );
}
