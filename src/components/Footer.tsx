export default function Footer() {
  return (
    <footer
      className="px-6 py-8 text-center"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      <p className="font-mono text-xs" style={{ color: "var(--muted)" }}>
        Liliana Beristain · {new Date().getFullYear()}
      </p>
    </footer>
  );
}
