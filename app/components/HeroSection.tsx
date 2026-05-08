import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      className="min-h-[100dvh] flex flex-col"
      style={{ background: "var(--background)", paddingTop: "72px" }}
    >
      <div className="max-w-6xl mx-auto px-6 flex-1 flex flex-col lg:flex-row gap-0 items-stretch w-full">
        {/* Left content */}
        <div className="flex-1 flex flex-col justify-center py-20 lg:pr-16">
          {/* Trust badge */}
          <div
            className="inline-flex items-center gap-2 mb-8 self-start px-3 py-1.5 text-xs font-semibold rounded"
            style={{
              background: "oklch(0.52 0.17 40 / 0.08)",
              color: "var(--accent)",
              border: "1px solid oklch(0.52 0.17 40 / 0.2)",
              letterSpacing: "0.04em",
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            5-Star Rated · GTA & Mississauga
          </div>

          {/* Headline — Manrope display weight, tight tracking */}
          <h1
            className="font-display leading-none mb-6"
            style={{
              fontSize: "clamp(3rem, 7vw, 5.5rem)",
              fontWeight: 800,
              color: "var(--foreground)",
              letterSpacing: "-0.03em",
            }}
          >
            The Handyman
            <br />
            <span style={{ color: "var(--accent)" }}>Worth Keeping.</span>
          </h1>

          <p
            className="text-lg leading-relaxed mb-4"
            style={{
              color: "var(--muted)",
              maxWidth: "46ch",
              fontFamily: "var(--font-body)",
            }}
          >
            HandyCraftsman delivers quality and trustworthiness that most homeowners
            have stopped expecting. Kitchen work, interior repairs, general home maintenance —
            done right, done once.
          </p>

          {/* The key differentiator — the review signal */}
          <div
            className="flex items-start gap-3 mb-10 p-4 rounded-lg"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              maxWidth: "46ch",
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="flex-shrink-0 mt-0.5"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              <span className="font-semibold" style={{ color: "var(--foreground)" }}>
                &ldquo;After multiple bad contractor experiences,
              </span>{" "}
              HandyCraftsman was exactly the quality and trustworthiness I had been looking
              for. This is the only handyman I will ever hire.&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="tel:6478032825"
              className="inline-flex items-center gap-2 px-8 py-4 rounded font-semibold text-base transition-all duration-150 active:scale-95"
              style={{
                background: "var(--accent)",
                color: "white",
                textDecoration: "none",
              }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.4a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.46 17.32z"/></svg>
              Call Now
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 px-8 py-4 rounded font-semibold text-base transition-all duration-150 active:scale-95"
              style={{
                background: "transparent",
                color: "var(--foreground)",
                border: "1.5px solid var(--border)",
                textDecoration: "none",
              }}
            >
              See Services
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
          </div>
        </div>

        {/* Right — Photo split */}
        <div
          className="hidden lg:block w-80 xl:w-96 relative overflow-hidden"
          style={{ marginTop: "0", marginBottom: "0" }}
        >
          <Image
            src="/images/photo1.jpg"
            alt="HandyCraftsman at work — GTA residential handyman services"
            fill
            style={{ objectFit: "cover", objectPosition: "center" }}
            priority
          />
          {/* Overlay label at bottom */}
          <div
            className="absolute bottom-8 left-6 right-6 px-5 py-4 rounded-lg"
            style={{
              background: "oklch(0.11 0.01 30 / 0.82)",
              backdropFilter: "blur(8px)",
            }}
          >
            <div
              className="font-display font-700 text-sm"
              style={{ color: "white", letterSpacing: "-0.01em" }}
            >
              GTA &amp; Mississauga Area
            </div>
            <div className="text-xs mt-0.5" style={{ color: "oklch(0.75 0.008 30)" }}>
              Kitchen · Interior · Maintenance
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
