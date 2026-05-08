export default function Footer() {
  return (
    <footer
      className="py-8"
      style={{
        background: "var(--ink-black)",
        borderTop: "1px solid oklch(0.2 0.01 30)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <span className="font-display font-800 text-base" style={{ color: "white", letterSpacing: "-0.02em" }}>
            HandyCraftsman
          </span>
          <p className="text-xs mt-1" style={{ color: "oklch(0.45 0.007 30)" }}>
            GTA &amp; Mississauga &nbsp;·&nbsp; Quality & Trustworthiness
          </p>
        </div>
        <div className="flex flex-col items-center md:items-end gap-1">
          <a
            href="tel:6478032825"
            className="text-sm font-semibold"
            style={{ color: "var(--accent)", textDecoration: "none" }}
          >
            647-803-2825
          </a>
          <p className="text-xs" style={{ color: "oklch(0.35 0.007 30)" }}>
            © {new Date().getFullYear()} HandyCraftsman
          </p>
        </div>
      </div>
    </footer>
  );
}
