export default function ContactSection() {
  return (
    <section id="contact" className="py-28" style={{ background: "var(--background)" }}>
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <span
            className="block text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: "var(--accent)", letterSpacing: "0.14em" }}
          >
            Get Started
          </span>
          <h2
            className="font-display leading-none mb-6"
            style={{
              fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
              fontWeight: 800,
              color: "var(--foreground)",
              letterSpacing: "-0.03em",
            }}
          >
            Ready for a
            <br />
            Handyman You
            <br />
            <span style={{ color: "var(--accent)" }}>Can Trust?</span>
          </h2>
          <p
            className="text-base leading-relaxed mb-10"
            style={{ color: "var(--muted)", maxWidth: "40ch" }}
          >
            Call HandyCraftsman. Describe the job. Get an honest assessment and a fair
            price — with no pressure to commit.
          </p>

          {/* Oversized phone CTA */}
          <a
            href="tel:6478032825"
            className="group inline-flex items-center gap-4 transition-all duration-200 active:scale-95"
            style={{ textDecoration: "none" }}
          >
            <div
              className="flex items-center justify-center w-14 h-14 rounded-full transition-transform duration-200 group-hover:scale-110"
              style={{ background: "var(--accent)" }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.4a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.46 17.32z"/></svg>
            </div>
            <div>
              <div
                className="font-display font-800 leading-none"
                style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)", color: "var(--foreground)", letterSpacing: "-0.03em" }}
              >
                647-803-2825
              </div>
              <div className="text-sm mt-1" style={{ color: "var(--muted)" }}>
                HandyCraftsman · GTA & Mississauga
              </div>
            </div>
          </a>
        </div>

        <div className="flex flex-col gap-5">
          {[
            {
              icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
              label: "Service Area",
              value: "GTA & Mississauga",
            },
            {
              icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"/></svg>,
              label: "Free Estimates",
              value: "Before work begins, no pressure",
            },
            {
              icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
              label: "Response Time",
              value: "Same-day callbacks, typically",
            },
            {
              icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
              label: "Insured",
              value: "Fully insured for residential work",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-5 rounded-xl px-6 py-5"
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            >
              <div
                className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: "oklch(0.52 0.17 40 / 0.1)", color: "var(--accent)" }}
              >
                {item.icon}
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                  {item.label}
                </div>
                <div className="font-semibold text-sm mt-0.5" style={{ color: "var(--foreground)" }}>
                  {item.value}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
