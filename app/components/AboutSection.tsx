export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-28"
      style={{
        background: "var(--ink-black)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <span
            className="block text-xs font-semibold uppercase tracking-widest mb-5"
            style={{ color: "var(--accent)", letterSpacing: "0.14em" }}
          >
            Why HandyCraftsman
          </span>
          <h2
            className="font-display leading-tight mb-6"
            style={{
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 800,
              color: "white",
              letterSpacing: "-0.03em",
            }}
          >
            Built on Trust.
            <br />
            Proven by Results.
          </h2>
          <p
            className="text-base leading-relaxed mb-5"
            style={{ color: "oklch(0.65 0.008 30)", maxWidth: "46ch" }}
          >
            Most homeowners in the GTA have a story about a contractor who didn&apos;t show up,
            overcharged, or delivered work that needed redoing. HandyCraftsman was built as
            the antidote to that experience.
          </p>
          <p
            className="text-base leading-relaxed"
            style={{ color: "oklch(0.65 0.008 30)", maxWidth: "46ch" }}
          >
            Quality and trustworthiness aren&apos;t marketing words here — they&apos;re the reason
            clients who&apos;ve been burned before choose to stay. When a reviewer says &ldquo;this is
            the only handyman I will ever hire,&rdquo; it&apos;s because HandyCraftsman proved it
            repeatedly, one job at a time.
          </p>
        </div>

        {/* Right column — values */}
        <div className="flex flex-col gap-6">
          {[
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"/></svg>
              ),
              title: "Quality That Shows",
              body: "Every job is assessed properly, executed with skill, and checked before we call it done. We don't cut corners because we don't need to.",
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              ),
              title: "Earned Trustworthiness",
              body: "We show up when we say we will, communicate clearly throughout, and price honestly. Trust is the result of consistent behaviour, not promises.",
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
              ),
              title: "Craftsman Mindset",
              body: "HandyCraftsman takes pride in the work itself. Whether it's a kitchen repair or a full interior project, the goal is always: done right, done to last.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex gap-4 items-start rounded-xl p-5"
              style={{
                background: "oklch(0.17 0.01 30)",
                border: "1px solid oklch(0.22 0.01 30)",
              }}
            >
              <div
                className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: "oklch(0.52 0.17 40 / 0.15)", color: "var(--accent)" }}
              >
                {item.icon}
              </div>
              <div>
                <div
                  className="font-display font-700 text-sm mb-1"
                  style={{ color: "white", letterSpacing: "-0.01em" }}
                >
                  {item.title}
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "oklch(0.55 0.008 30)" }}>
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
