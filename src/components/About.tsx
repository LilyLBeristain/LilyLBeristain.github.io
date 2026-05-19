"use client";

import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";

export default function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-16 md:grid-cols-[1fr_1.6fr]">
          <SectionTitle label="01 · About" title="Who I am" />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5 text-base leading-relaxed"
            style={{ color: "var(--fg-muted)" }}
          >
            <p>
              I&apos;m a backend-focused software engineer currently pursuing a
              Master&apos;s in Visual Computing at Simon Fraser University, where
              my work sits at the intersection of computer vision, applied ML,
              and systems engineering.
            </p>
            <p>
              Before SFU, I spent three years building production systems in
              industry — shipping a full-stack platform at an AI EdTech startup
              and developing enterprise backend modules serving universities with
              tens of thousands of students.
            </p>
            <p>
              My focus is on building things that actually run: end-to-end
              pipelines, deployable APIs, and modular architectures that hold up
              under real conditions. I care more about the system as a whole than
              about any individual component.
            </p>
            <p>
              I&apos;m looking for co-op or applied engineering roles where I can
              contribute to AI infrastructure, computer vision systems, or
              production ML pipelines.
            </p>

            {/* Education callout */}
            <div
              className="mt-8 rounded-xl p-5"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              <p
                className="mb-3 font-mono text-xs tracking-widest uppercase"
                style={{ color: "var(--accent-light)" }}
              >
                Education
              </p>
              <div className="space-y-2">
                <div>
                  <p className="text-sm font-medium" style={{ color: "var(--fg)" }}>
                    MSc Visual Computing — Simon Fraser University
                  </p>
                  <p className="font-mono text-xs" style={{ color: "var(--muted)" }}>
                    Expected Dec 2026 · 1st Place, MPCS Innovation Competition 2025
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color: "var(--fg)" }}>
                    BEng Computer Engineering — UAM, Mexico City
                  </p>
                  <p className="font-mono text-xs" style={{ color: "var(--muted)" }}>
                    2021 · 1st Place, BSc Research Diploma Award
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color: "var(--fg)" }}>
                    Web Development — Seoul Institute of Technology
                  </p>
                  <p className="font-mono text-xs" style={{ color: "var(--muted)" }}>
                    2020 · Full Government Scholarship · Excellence Award
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
