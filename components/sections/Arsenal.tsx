"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { githubProfileUrl, tools } from "@/lib/data/tools";

export default function Arsenal() {
  const headingRef = useRef<HTMLDivElement>(null);
  const inView = useInView(headingRef, { once: true, margin: "-80px" });

  return (
    <section
      id="tools"
      className="w-full py-10 sm:py-12"
      style={{ background: "transparent" }}
      aria-labelledby="arsenal-heading"
    >
      <div className="max-w-350 mx-auto px-6 lg:px-20">
        <div ref={headingRef} className="flex items-end gap-6 mb-8">
          <div className="flex flex-col gap-2">
            <motion.span
              className="font-orbitron text-xs tracking-widest uppercase"
              style={{ color: "var(--accent)", opacity: 0.6 }}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 0.6 } : {}}
              transition={{ duration: 0.5 }}
            >
              02 / 05
            </motion.span>
            <motion.h2
              id="arsenal-heading"
              className="font-display font-bold leading-none"
              style={{
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                color: "var(--text-primary)",
              }}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              TOOLS &amp; PROJECTS
            </motion.h2>
          </div>
          <motion.div
            className="flex-1 h-px mb-3 origin-left hidden md:block"
            style={{ background: "var(--grid-line)" }}
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          />
        </div>

        <div className="border-y border-white/10 divide-y divide-white/10">
          {tools.map((tool) => (
            <article key={tool.id} className="py-6 sm:py-7">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <a
                    href={tool.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-display font-bold text-lg text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] focus-visible:ring-2"
                  >
                    {tool.title}
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </a>
                  <span className="font-mono text-[10px] text-gray-300 px-2 py-1 rounded-sm border border-white/10 bg-white/5">
                    {tool.tag}
                  </span>
                </div>
                <a
                  href={tool.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] tracking-wide text-[var(--text-muted)] transition-colors hover:text-[var(--accent)] sm:ml-auto"
                >
                  VIEW PROJECT ↗
                </a>
              </div>

              <p className="mt-3 max-w-4xl text-sm leading-relaxed text-[var(--text-muted)]">
                {tool.description}
              </p>

              <ul
                className="mt-4 flex flex-wrap gap-2"
                aria-label={`${tool.title} technologies`}
              >
                {tool.stack.map((technology) => (
                  <li
                    key={technology}
                    className="font-mono text-[10px] px-2.5 py-1 rounded-sm border border-white/10 bg-white/5 text-gray-300"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="flex flex-col gap-3 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[var(--text-muted)]">
            More tools, code, and security projects on GitHub.
          </p>
          <a
            href={githubProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-[var(--accent)] transition-colors hover:text-white focus-visible:ring-2"
          >
            EXPLORE GITHUB ↗
          </a>
        </div>
      </div>
    </section>
  );
}
