// components/MiniHero.jsx
const ARTWORK = {
  desktop: "/brand-assets/hero-interior-network.webp",
  mobile: "/brand-assets/hero-interior-network-mobile.webp",
};

const LEGACY_VARIANTS = {
  "neon-waves": "/brand-assets/neon-waves-mini-hero.webp",
  "neon-middle": "/brand-assets/neon-wave-middle-mini-hero.webp",
  "neon-top-bottom": "/brand-assets/neon-wave-top-bottom-mini-hero.webp",
  "neon-node": "/brand-assets/neon-node-mini-hero.webp",
  "neon-nodes": "/brand-assets/neon-nodes-hero.webp",
  "blue-waves": "/brand-assets/blue-waves-mini-hero.webp",
};

const OVERLAYS = {
  std: "from-slate-900/50 via-[#0B1020]/60 to-[#0B1020]/75",
  strong: "from-[#0B1020]/70 via-[#0B1020]/65 to-[#0B1020]/80",
};

const ACCENT_GRADIENT =
  "bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent";

function AccentText({ text, accent }) {
  const idx = accent && typeof text === "string" ? text.indexOf(accent) : -1;
  if (idx === -1) {
    return <span className="text-white">{text}</span>;
  }
  return (
    <span className="text-white">
      {text.slice(0, idx)}
      <span className={ACCENT_GRADIENT}>{accent}</span>
      {text.slice(idx + accent.length)}
    </span>
  );
}

// Renders the hero title. When `breakBefore` is provided, the text from that
// phrase onward starts a new line at sm+ breakpoints only — mobile wraps
// naturally. Accent phrases are applied within each segment.
function TitleText({ title, accent, breakBefore }) {
  let segments = [title];
  if (breakBefore && typeof title === "string") {
    const i = title.indexOf(breakBefore);
    if (i > 0) segments = [title.slice(0, i), title.slice(i)];
  }
  return segments.map((seg, si) => (
    <span key={si} className={si === 1 ? "lg:block" : undefined}>
      <AccentText text={seg} accent={accent} />
    </span>
  ));
}

export default function MiniHero({
  title,
  titleAccent,
  subtitle,
  badge,
  variant = "network",
  compact = false,
  position = "center 62%",
  accent,
  accentSecondary = false,
  breakBefore,
  children,
}) {
  const isNetwork = variant === "network" || !LEGACY_VARIANTS[variant];
  const legacySrc = LEGACY_VARIANTS[variant];
  const overlay = isNetwork ? "std" : (variant === "neon-nodes" ? "strong" : "std");

  return (
    <section
      className={`relative flex items-center justify-center overflow-hidden ${
        compact
          ? "min-h-[200px] sm:min-h-[230px]"
          : "min-h-[280px] sm:min-h-[320px] md:min-h-[340px]"
      }`}
    >
      {/* Hero artwork — approved interior network image (responsive variants) */}
      <div className="absolute inset-0 -z-10 bg-[#0B1020] bg-cover" aria-hidden="true">
        {isNetwork ? (
          <>
            <div
              className="absolute inset-0 bg-cover md:hidden"
              style={{ backgroundImage: `url('${ARTWORK.mobile}')`, backgroundPosition: position }}
            />
            <div
              className="absolute inset-0 bg-cover hidden md:block"
              style={{ backgroundImage: `url('${ARTWORK.desktop}')`, backgroundPosition: position }}
            />
          </>
        ) : (
          <div
            className="absolute inset-0 bg-cover"
            style={{ backgroundImage: `url('${legacySrc}')`, backgroundPosition: position }}
          />
        )}
      </div>

      {/* Readability overlay — same diagonal treatment as the homepage hero,
          per-variant strength, deepened in compact mode for a quieter look */}
      <div
        className={`absolute inset-0 -z-10 bg-gradient-to-br ${
          compact
            ? "from-[#0B1020]/80 via-[#0B1020]/65 to-[#0B1020]/80"
            : OVERLAYS[overlay]
        }`}
      />

      {/* Bottom edge blend into page background */}
      <div className="hero-edge-blend" />

      <div className="container relative z-10 text-center max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        {badge && (
          <span className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs sm:text-sm font-medium uppercase tracking-wider mb-5">
            {badge}
          </span>
        )}
        <h1 className={`${compact ? "type-hero-legal" : "type-hero-page"} text-balance`}>
          <TitleText title={title} accent={accent} breakBefore={breakBefore} />
          {titleAccent && (
            <span className={`block mt-3 ${accentSecondary ? ACCENT_GRADIENT : "text-blue-400"}`}>
              {titleAccent}
            </span>
          )}
        </h1>
        {subtitle && (
          <p className="type-hero-sub mt-6 max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
        {children && (
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
