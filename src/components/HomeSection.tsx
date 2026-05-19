"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, FileText, ArrowDown } from "lucide-react";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function HomeSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-start justify-center px-6 pt-24 pb-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          {/* Status pill */}
          <motion.div variants={item} className="mb-8">
            <span
              className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-xs"
              style={{
                background: "var(--accent-glow)",
                border: "1px solid rgba(16,185,129,0.25)",
                color: "var(--accent-light)",
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: "var(--accent)", boxShadow: "0 0 6px var(--accent)" }}
              />
              Available for Co-op · Vancouver, BC
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={item}
            className="mb-4 leading-none"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(2.8rem, 7vw, 5rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "var(--fg)",
            }}
          >
            Liliana
            <br />
            <span className="text-gradient">Lopez</span>
          </motion.h1>

          {/* Title */}
          <motion.p
            variants={item}
            className="mb-6 text-lg font-medium md:text-xl"
            style={{ color: "var(--fg-muted)", fontFamily: "'DM Sans', sans-serif" }}
          >
            Software Engineer · Applied AI & Computer Vision Systems
          </motion.p>

          {/* Value proposition */}
          <motion.p
            variants={item}
            className="mb-10 max-w-xl text-base leading-relaxed md:text-lg"
            style={{ color: "var(--fg-muted)" }}
          >
            I build end-to-end AI systems — from GPU-deployed computer vision
            pipelines to production REST APIs. Currently pursuing a Master&apos;s
            in Visual Computing at SFU.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="flex flex-wrap items-center gap-3"
          >
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-200"
              style={{
                background: "var(--accent)",
                color: "#fff",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--accent-light)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--accent)";
              }}
            >
              <FileText size={14} />
              Resume
            </a>

            <a
              href="https://github.com/LilyLBeristain"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-200"
              style={{
                background: "var(--surface)",
                color: "var(--fg)",
                border: "1px solid var(--border)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(16,185,129,0.4)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
              }}
            >
              <Github size={14} />
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/lilianaberistain"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-200"
              style={{
                background: "var(--surface)",
                color: "var(--fg)",
                border: "1px solid var(--border)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(16,185,129,0.4)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
              }}
            >
              <Linkedin size={14} />
              LinkedIn
            </a>

            <a
              href="mailto:llopezberist@gmail.com"
              className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-200"
              style={{
                background: "var(--surface)",
                color: "var(--fg)",
                border: "1px solid var(--border)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(16,185,129,0.4)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
              }}
            >
              <Mail size={14} />
              Contact
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            style={{ color: "var(--muted)" }}
          >
            <ArrowDown size={18} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
