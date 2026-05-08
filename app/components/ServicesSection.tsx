"use client";

const services = [
  {
    num: "01",
    title: "Kitchen Work",
    description:
      "Kitchens are the most-used rooms in any home — and the most likely to show wear. HandyCraftsman handles kitchen hardware, cabinet adjustments, backsplash work, fixture installation, and the detailed repair tasks that keep your kitchen functional and looking sharp. No overselling, no unnecessary scope creep.",
    tags: ["Fixtures", "Hardware", "Repairs"],
  },
  {
    num: "02",
    title: "Interior Repairs",
    description:
      "Interior work demands attention to detail and an understanding that every repair affects how a home looks and feels. Drywall patching, door and trim work, shelving installation, wall repairs, and finishing tasks — HandyCraftsman does the kind of interior work you notice by how seamless it looks.",
    tags: ["Drywall", "Trim", "Finishing"],
  },
  {
    num: "03",
    title: "General Handyman",
    description:
      "The full scope of residential handyman services for GTA and Mississauga homeowners. Whatever the task — assembling, mounting, fixing, replacing, or maintaining — HandyCraftsman brings the skills and tools to handle it properly. No job too small if it needs doing right.",
    tags: ["Residential", "GTA", "All Trades"],
  },
  {
    num: "04",
    title: "Home Maintenance",
    description:
      "Regular home maintenance prevents expensive surprises. HandyCraftsman performs seasonal and ongoing maintenance tasks: weatherstripping, caulking, hardware inspection, minor plumbing adjustments, and the dozen other small tasks that keep a home in top condition and save money over time.",
    tags: ["Preventive", "Seasonal", "Savings"],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-28" style={{ background: "var(--background)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span
              className="block text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: "var(--accent)", letterSpacing: "0.14em" }}
            >
              Services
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
              What Gets Done
              <br />
              Properly.
            </h2>
          </div>
          <p
            className="text-base leading-relaxed max-w-xs"
            style={{ color: "var(--muted)" }}
          >
            Kitchen to maintenance, every job handled with
            the same craftsman standard.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {services.map((svc) => (
            <div
              key={svc.num}
              className="rounded-xl p-8 transition-all duration-200 cursor-default"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 10px 30px oklch(0.52 0.17 40 / 0.08)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <div className="flex items-start justify-between mb-6">
                <span
                  className="font-display font-800 text-4xl leading-none"
                  style={{ color: "oklch(0.88 0.005 30)" }}
                >
                  {svc.num}
                </span>
                <div className="flex gap-2 flex-wrap justify-end">
                  {svc.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-semibold px-2.5 py-1 rounded"
                      style={{
                        background: "oklch(0.52 0.17 40 / 0.08)",
                        color: "var(--accent)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <h3
                className="font-display font-700 text-xl mb-3"
                style={{ color: "var(--foreground)", letterSpacing: "-0.02em" }}
              >
                {svc.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {svc.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
