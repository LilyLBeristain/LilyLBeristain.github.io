"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";
import SectionTitle from "./SectionTitle";

const links = [
  {
    label: "Email",
    value: "llopezberist@gmail.com",
    href: "mailto:llopezberist@gmail.com",
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "github.com/LilyLBeristain",
    href: "https://github.com/LilyLBeristain",
    icon: Github,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/lilianaberistain",
    href: "https://linkedin.com/in/lilianaberistain",
    icon: Linkedin,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle label="04 · Contact" title="Get in touch" align="center" />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-12 max-w-lg text-center text-base"
          style={{ color: "var(--fg-muted)" }}
        >
          Open to co-op, internship, and applied engineering roles. Feel free
          to reach out directly.
        </motion.p>

        <div className="mx-auto flex max-w-xl flex-col gap-4">
          {links.map(({ label, value, href, icon: Icon }, index) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="flex items-center gap-4 rounded-xl p-5 transition-all duration-300 glow-border group"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                textDecoration: "none",
              }}
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                style={{
                  background: "var(--accent-glow)",
                  border: "1px solid rgba(99,102,241,0.2)",
                }}
              >
                <Icon size={16} style={{ color: "var(--accent-light)" }} />
              </div>
              <div>
                <p className="text-xs font-medium" style={{ color: "var(--muted)" }}>
                  {label}
                </p>
                <p
                  className="text-sm font-medium transition-colors duration-200"
                  style={{ color: "var(--fg)" }}
                >
                  {value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
