"use client";

import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle label="03 · Experience" title="Where I've worked" />

        <div className="relative space-y-6">
          {/* Vertical line */}
          <div
            className="absolute left-0 top-2 hidden h-full w-px md:block"
            style={{
              background:
                "linear-gradient(to bottom, var(--accent), transparent)",
            }}
          />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative md:pl-10"
            >
              {/* Dot */}
              <div
                className="absolute -left-[5px] top-[10px] hidden h-2.5 w-2.5 rounded-full md:block"
                style={{
                  background: "var(--accent)",
                  boxShadow: "0 0 8px var(--accent)",
                }}
              />

              <div
                className="rounded-2xl p-7 transition-all duration-300"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                }}
              >
                {/* Header */}
                <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3
                      className="text-base font-semibold"
                      style={{
                        fontFamily: "'Syne', sans-serif",
                        fontWeight: 700,
                        color: "var(--fg)",
                      }}
                    >
                      {exp.role}
                    </h3>
                    <p
                      className="text-sm font-medium"
                      style={{ color: "var(--accent-light)" }}
                    >
                      {exp.company}
                    </p>
                    <p className="text-xs" style={{ color: "var(--muted)" }}>
                      {exp.companyDescription}
                    </p>
                  </div>
                  <div className="text-right">
                    <span
                      className="font-mono text-xs"
                      style={{ color: "var(--muted)" }}
                    >
                      {exp.period}
                    </span>
                    <p className="font-mono text-xs" style={{ color: "var(--muted)" }}>
                      {exp.location}
                    </p>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-2">
                  {exp.bullets.map((bullet, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm leading-relaxed"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      <span
                        className="mt-[7px] h-1 w-1 shrink-0 rounded-full"
                        style={{ background: "var(--accent)" }}
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
