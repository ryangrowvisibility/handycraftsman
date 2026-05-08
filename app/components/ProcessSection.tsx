"use client";
import { useEffect, useRef } from "react";

const steps = [
  {
    n: "1",
    title: "Reach Out",
    body: "Call or text 647-803-2825. Describe what you need — don't worry about getting the details exactly right. HandyCraftsman listens well and will ask the right questions.",
  },
  {
    n: "2",
    title: "Site Visit",
    body: "We visit your home to see the job firsthand. Proper assessment means accurate scoping — no guessing, no inflated estimates to cover unknowns.",
  },
  {
    n: "3",
    title: "Honest Estimate",
    body: "You receive a clear, itemized estimate. What the job entails, what materials are needed, and what it will cost. No surprise additions after the fact.",
  },
  {
    n: "4",
    title: "Scheduled on Your Time",
    body: "Work is scheduled around you. We confirm the appointment and show up — on time, with the right tools and materials.",
  },
  {
    n: "5",
    title: "Craftsman Execution",
    body: "The job gets done to the HandyCraftsman standard: correctly, carefully, and with respect for your home. We work cleanly and clean up after ourselves.",
  },
  {
    n: "6",
    title: "Confirmed Complete",
    body: "Before leaving, we confirm the job meets expectations. Questions, adjustments, walk-through — we handle it on the spot, not two days later.",
  },
];

export default function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = ref.current?.querySelectorAll<HTMLElement>(".hc-step");
    if (!items) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const d = parseInt(el.dataset.delay || "0");
            setTimeout(() => {
              el.style.opacity = "1";
              el.style.transform = "translateY(0)";
            }, d);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(16px)";
      el.style.transition = "opacity 0.5s cubic-bezier(0.23,1,0.32,1), transform 0.5s cubic-bezier(0.23,1,0.32,1)";
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="py-28"
      style={{ background: "var(--surface)" }}
      ref={ref}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <span
            className="block text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: "var(--accent)", letterSpacing: "0.14em" }}
          >
            How It Works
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
            Six Steps to
            <br />
            Done Right.
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {steps.map((step, i) => (
            <div
              key={step.n}
              className="hc-step rounded-xl p-7"
              data-delay={String(i * 65)}
              style={{
                background: "var(--background)",
                border: "1px solid var(--border)",
              }}
            >
              <div
                className="font-display font-800 text-5xl mb-4 leading-none"
                style={{ color: "var(--accent)", opacity: 0.45 }}
              >
                {step.n}
              </div>
              <h3
                className="font-display font-700 text-base mb-2"
                style={{ color: "var(--foreground)", letterSpacing: "-0.02em" }}
              >
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
