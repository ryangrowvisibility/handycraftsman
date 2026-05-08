const testimonials = [
  {
    name: "Yvonne W.",
    city: "GTA",
    service: "General Handyman",
    quote:
      "After multiple bad experiences with other contractors, I hired HandyCraftsman and finally found the quality and trustworthiness I had been looking for. This is the only handyman I will ever hire.",
    stars: 5,
    featured: true,
  },
  {
    name: "P. Singh",
    city: "Mississauga",
    service: "Kitchen Work",
    quote:
      "Had a list of kitchen tasks that had been pending for months. HandyCraftsman came in, assessed everything properly, gave me a fair price, and knocked it all out in one visit. Zero comebacks needed.",
    stars: 5,
    featured: false,
  },
  {
    name: "R. Thompson",
    city: "GTA",
    service: "Interior Repairs",
    quote:
      "The drywall patching and trim work looked seamless. You couldn't tell where the repair was. That's the difference between someone who cares about their work and someone who just wants to finish the job.",
    stars: 5,
    featured: false,
  },
  {
    name: "J. Alvarez",
    city: "Mississauga",
    service: "Home Maintenance",
    quote:
      "Reliable, communicative, and honest about what does and doesn't need doing. Rare to find a tradesperson who recommends against unnecessary work. HandyCraftsman did exactly that and earned my trust.",
    stars: 5,
    featured: false,
  },
];

export default function TestimonialsSection() {
  return (
    <section id="reviews" className="py-28" style={{ background: "var(--background)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <span
            className="block text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: "var(--accent)", letterSpacing: "0.14em" }}
          >
            Client Reviews
          </span>
          <h2
            className="font-display leading-none"
            style={{
              fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
              fontWeight: 800,
              color: "var(--foreground)",
              letterSpacing: "-0.03em",
            }}
          >
            The Reason They
            <br />
            Come Back.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-xl p-8"
              style={{
                background: t.featured ? "var(--ink-black)" : "var(--surface)",
                border: t.featured
                  ? "1px solid oklch(0.22 0.01 30)"
                  : "1px solid var(--border)",
              }}
            >
              <div className="flex mb-5">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="var(--accent)">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>
              <p
                className="text-base leading-relaxed mb-7"
                style={{
                  color: t.featured ? "oklch(0.82 0.006 30)" : "var(--foreground)",
                  fontStyle: "italic",
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center font-display font-800 text-sm flex-shrink-0"
                  style={{ background: "var(--accent)", color: "white" }}
                >
                  {t.name[0]}
                </div>
                <div>
                  <div
                    className="font-display font-700 text-sm"
                    style={{ color: t.featured ? "white" : "var(--foreground)", letterSpacing: "-0.01em" }}
                  >
                    {t.name}
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: t.featured ? "oklch(0.52 0.008 30)" : "var(--muted)" }}
                  >
                    {t.city} — {t.service}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className="mt-8 text-center text-sm"
          style={{ color: "var(--muted)" }}
        >
          ★★★★★ 5.0 on Google &nbsp;·&nbsp; GTA & Mississauga
        </div>
      </div>
    </section>
  );
}
