"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Trophy, Construction, ChevronDown } from "lucide-react";
import TechBadge from "./TechBadge";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [open, setOpen] = useState(false);
  const isFlagship = project.flagship;

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.12 }}
      className="relative rounded-2xl overflow-hidden"
      style={{
        background: isFlagship
          ? "linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)"
          : "var(--surface)",
        border: isFlagship
          ? "1px solid rgba(16,185,129,0.28)"
          : "1px solid var(--border)",
      }}
    >
      {/* Flagship accent line */}
      {isFlagship && (
        <div
          className="absolute left-0 top-0 h-full w-[3px]"
          style={{
            background: "linear-gradient(to bottom, var(--accent), transparent)",
          }}
        />
      )}

      {/* Cover — always visible, clickable */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-8 py-7 flex items-start justify-between gap-4 group transition-colors duration-200"
        aria-expanded={open}
      >
        <div className="flex-1 min-w-0">
          {/* Status badges */}
          <div className="mb-3 flex items-center gap-2 flex-wrap">
            {project.award && (
              <span
                className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-md"
                style={{
                  background: "var(--accent-glow)",
                  color: "var(--accent-light)",
                  border: "1px solid rgba(16,185,129,0.2)",
                }}
              >
                <Trophy size={10} />
                {project.award}
              </span>
            )}
            {project.status === "in-development" && (
              <span
                className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-md"
                style={{
                  background: "var(--subtle)",
                  color: "var(--muted)",
                  border: "1px solid var(--border)",
                }}
              >
                <Construction size={10} />
                In Development
              </span>
            )}
          </div>

          {/* Title */}
          <h3
            className="text-lg font-bold leading-snug mb-2"
            style={{
              fontFamily: "'Syne', sans-serif",
              color: "var(--fg)",
            }}
          >
            {project.title}
          </h3>

          {/* Short description — always visible */}
          <p className="text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
            {project.description}
          </p>
        </div>

        {/* Chevron */}
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="shrink-0 mt-1 rounded-lg p-1.5"
          style={{
            color: open ? "var(--accent)" : "var(--muted)",
            background: open ? "var(--accent-glow)" : "transparent",
          }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </button>

      {/* Expanded content */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div
              className="px-8 pb-7"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              {/* Bullets */}
              <ul className="mt-5 mb-6 space-y-2">
                {project.bullets.map((bullet, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm"
                    style={{ color: "var(--fg-muted)" }}
                  >
                    <span
                      className="mt-[6px] h-1 w-1 shrink-0 rounded-full"
                      style={{ background: "var(--accent)" }}
                    />
                    {bullet}
                  </li>
                ))}
              </ul>

              {/* Footer: tech + links */}
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <TechBadge
                      key={t}
                      label={t}
                      variant={isFlagship ? "accent" : "default"}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="rounded-lg p-2 transition-colors duration-200"
                      style={{
                        color: "var(--muted)",
                        background: "var(--subtle)",
                        border: "1px solid var(--border)",
                      }}
                      aria-label="GitHub"
                    >
                      <Github size={15} />
                    </a>
                  )}
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="rounded-lg p-2 transition-colors duration-200"
                      style={{
                        color: "var(--muted)",
                        background: "var(--subtle)",
                        border: "1px solid var(--border)",
                      }}
                      aria-label="Live demo"
                    >
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
