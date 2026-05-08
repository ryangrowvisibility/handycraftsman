"use client";
import { useState } from "react";

const faqs = [
  {
    q: "What areas does HandyCraftsman serve?",
    a: "We serve the GTA (Greater Toronto Area) and Mississauga. Not sure if we cover your area? Call and we'll let you know quickly — we don't waste your time.",
  },
  {
    q: "What kinds of jobs do you handle?",
    a: "Handyman services, kitchen work, interior repairs, and home maintenance. From small punch-list items to more involved interior projects — if it needs skilled hands and an eye for quality, we likely take it on. Call with your specific project and we'll be straight with you.",
  },
  {
    q: "Are you insured?",
    a: "Yes. We carry insurance appropriate to the work we do. Protecting your home and our team is not negotiable.",
  },
  {
    q: "How do you handle estimates?",
    a: "We assess the job in person and give you a clear, honest estimate before any work starts. No ambiguity, no padding, no fine print. You make an informed decision before we pick up a tool.",
  },
  {
    q: "How quickly can you schedule?",
    a: "We're responsive. Most clients hear back the same day. Scheduling depends on current bookings, but we don't leave you waiting for a week wondering if we got your message.",
  },
  {
    q: "What makes HandyCraftsman different from other contractors?",
    a: "Clients who've had bad contractor experiences say it comes down to two things: quality of work and trustworthiness. HandyCraftsman delivers both. That's not a claim — it's the direct feedback from people who were surprised it was possible.",
  },
  {
    q: "How do I get started?",
    a: "Call 647-803-2825 or text if you prefer. Describe your project briefly and we'll take it from there.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-28" style={{ background: "var(--surface)" }}>
      <div className="max-w-3xl mx-auto px-6">
        <div className="mb-14">
          <span
            className="block text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: "var(--accent)", letterSpacing: "0.14em" }}
          >
            FAQs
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
            Quick Answers.
          </h2>
        </div>

        <div className="flex flex-col">
          {faqs.map((faq, idx) => (
            <div key={idx} style={{ borderTop: "1px solid var(--border)" }}>
              <button
                onClick={() => setOpen(open === idx ? null : idx)}
                className="w-full flex items-center justify-between py-5 text-left"
                aria-expanded={open === idx}
                style={{ background: "transparent", border: "none", cursor: "pointer" }}
              >
                <span
                  className="font-display font-700 text-base pr-8"
                  style={{ color: "var(--foreground)", letterSpacing: "-0.01em" }}
                >
                  {faq.q}
                </span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{
                    color: "var(--muted)",
                    flexShrink: 0,
                    transform: open === idx ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.22s cubic-bezier(0.23,1,0.32,1)",
                  }}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              {open === idx && (
                <p className="pb-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {faq.a}
                </p>
              )}
            </div>
          ))}
          <div style={{ borderTop: "1px solid var(--border)" }} />
        </div>
      </div>
    </section>
  );
}
