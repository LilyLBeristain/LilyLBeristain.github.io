type TechBadgeProps = {
  label: string;
  variant?: "default" | "accent";
};

export default function TechBadge({
  label,
  variant = "default",
}: TechBadgeProps) {
  if (variant === "accent") {
    return (
      <span
        className="inline-block rounded-md px-2.5 py-1 font-mono text-xs font-medium"
        style={{
          background: "rgba(16,185,129,0.08)",
          color: "#059669",
          border: "1px solid rgba(16,185,129,0.2)",
        }}
      >
        {label}
      </span>
    );
  }

  return (
    <span
      className="inline-block rounded-md px-2.5 py-1 font-mono text-xs font-medium"
      style={{
        background: "var(--subtle)",
        color: "var(--fg-muted)",
        border: "1px solid var(--border)",
      }}
    >
      {label}
    </span>
  );
}
