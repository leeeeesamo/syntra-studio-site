import Link from 'next/link';

const floatingOrbs = [
  { size: 16, x: '15%', y: '20%', opacity: 0.12, duration: 22 },
  { size: 22, x: '70%', y: '18%', opacity: 0.10, duration: 28 },
  { size: 14, x: '55%', y: '55%', opacity: 0.11, duration: 26 },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden section">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        {/* Hero background image */}
        <div className="absolute inset-0 hero-bg" />

        {/* Enhanced overlay gradient for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/40 via-[#0B1020]/60 to-[#0B1020]/70" />

        {/* Floating elements (kept subtle) — pure CSS */}
        <div className="absolute inset-0 overflow-hidden">
          {floatingOrbs.map((orb, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white/5 animate-float"
              style={{
                width: `${orb.size}rem`,
                height: `${orb.size}rem`,
                left: orb.x,
                top: orb.y,
                opacity: orb.opacity,
                animationDuration: `${orb.duration}s`,
                animationDelay: `${i * 2}s`,
              }}
            />
          ))}
        </div>

        {/* Bottom edge blend into page background */}
        <div className="hero-edge-blend" />

      </div>

      {/* Content */}
      <div className="container relative z-10">
        {/* Localized radial scrim behind the text for contrast */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_55%_at_50%_45%,rgba(11,16,32,0.6)_0%,rgba(11,16,32,0.25)_55%,transparent_75%)]" />
        <div className="text-center max-w-5xl mx-auto relative">
          <span
            className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs sm:text-sm font-medium uppercase tracking-wider mb-5"
          >
            Reliable by Design
          </span>

          <h1 className="type-hero-home text-balance mb-6">
            <span className="text-white">
              Websites and tools that work{" "}
              <span className="lg:block">
                <span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">
                  as hard as you do.
                </span>
              </span>
            </span>
          </h1>

          <p
            className="type-hero-sub max-w-3xl mx-auto mb-6 animate-fade-in-up animate-delay-100"
            style={{ opacity: 0 }}
          >
            Syntra Digital Solutions helps service-based businesses build dependable websites, streamline their workflows, and create digital infrastructure that supports real day-to-day operations.
          </p>

          <p
            className="type-hero-sub text-slate-400 max-w-3xl mx-auto mb-8 animate-fade-in-up animate-delay-200"
            style={{ opacity: 0 }}
          >
            From planning and implementation to ongoing support — we focus on building things you can rely on long after launch.
          </p>

          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animate-delay-300"
            style={{ opacity: 0 }}
          >
            <Link href="/contact" className="btn-primary">
              Get a Free Consultation
            </Link>
            <a
              href="https://calendar.app.google/ksQAmHgw43DNEvyx9"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              Schedule a Free Consultation
            </a>
            <Link
              href="/services"
              className="text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium"
            >
              Explore our services &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
