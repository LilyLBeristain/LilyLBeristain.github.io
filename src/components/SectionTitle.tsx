"use client";

import { motion } from "framer-motion";

type SectionTitleProps = {
  label: string;
  title: string;
  align?: "left" | "center";
};

export default function SectionTitle({
  label,
  title,
  align = "left",
}: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-12 ${align === "center" ? "text-center" : ""}`}
    >
      <span
        className="mb-3 inline-block font-mono text-xs tracking-[0.2em] uppercase"
        style={{ color: "var(--accent-light)" }}
      >
        {label}
      </span>
      <h2
        className="font-display text-3xl font-700 leading-tight text-foreground md:text-4xl"
        style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700 }}
      >
        {title}
      </h2>
      <div
        className="mt-4 h-px w-12"
        style={{
          background:
            align === "center"
              ? "linear-gradient(to right, transparent, var(--accent), transparent)"
              : "linear-gradient(to right, var(--accent), transparent)",
          marginLeft: align === "center" ? "auto" : undefined,
          marginRight: align === "center" ? "auto" : undefined,
        }}
      />
    </motion.div>
  );
}
