"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { X } from "lucide-react";

const LINKEDIN_URL = "https://linkedin.com/in/vishal-kumar-319668325/";
const GITHUB_URL = "https://github.com/xbtye";
const EMAIL_URL = "mailto:vs1120204@gmail.com";

function MagneticText({ children }: { children: string }) {
  const textRef = useRef<HTMLSpanElement>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const letters = Array.from(children);

  return (
    <span
      ref={textRef}
      className="magnetic-text"
      onPointerMove={(event) => {
        const bounds = textRef.current?.getBoundingClientRect();
        if (bounds) setPointer({ x: event.clientX - bounds.left, y: event.clientY - bounds.top });
      }}
      onPointerLeave={() => setPointer(null)}
      aria-label={children}
    >
      {letters.map((letter, index) => {
        const distance = Infinity;
        const scale = distance < 52 ? 1 + 0.48 * (1 - distance / 52) : 1;
        return <span key={index} aria-hidden="true" style={{ transform: `scale(${scale})` }}>{letter === " " ? "\u00a0" : letter}</span>;
      })}
    </span>
  );
}

const channels = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: LINKEDIN_URL,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    id: "github",
    label: "GitHub",
    href: GITHUB_URL,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    ),
  },
  {
    id: "email",
    label: "Email",
    href: EMAIL_URL,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const detailsDialogRef = useRef<HTMLDialogElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const dialog = detailsDialogRef.current;
    if (!dialog) return;

    if (profileOpen && !dialog.open) dialog.showModal();
    if (!profileOpen && dialog.open) dialog.close();
  }, [profileOpen]);

  return (
    <section
      id="contact"
      className="w-full py-10 sm:py-12"
      style={{ background: "transparent" }}
      aria-labelledby="contact-heading"
    >
      <div ref={ref} className="max-w-350 mx-auto px-6 lg:px-20">
        {/* Header */}
        <div className="flex items-end gap-6 mb-8">
          <div className="flex flex-col gap-2">
            <motion.span
              className="font-orbitron text-xs tracking-widest uppercase"
              style={{ color: "var(--accent)", opacity: 0.6 }}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 0.6 } : {}}
              transition={{ duration: 0.5 }}
            >
              05 / 05
            </motion.span>
            <motion.h2
              id="contact-heading"
              className="font-display font-bold leading-none"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", color: "var(--text-primary)" }}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              INITIATE CONTACT
            </motion.h2>
          </div>
          <motion.div
            className="flex-1 h-px mb-3 origin-left hidden md:block"
            style={{ background: "var(--grid-line)" }}
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            aria-hidden="true"
          />
        </div>

        {/* Intro — full width above the contact grid */}
        <motion.p
          className="text-base mb-6 max-w-lg"
          style={{ color: "var(--text-muted)", lineHeight: 1.8 }}
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <MagneticText>Wanna lockin wit me? Let&apos;s cook together. If you&apos;re interested in collaborating and building cool things, feel free to reach out LinkedIn or send an Email. I&apos;ll get back to you within 2 business days. Always open to new ideas and projects!</MagneticText>
        </motion.p>

        {/* Social links and workspace photos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 items-stretch">
          <div className="col-span-full flex h-48 flex-col items-center justify-center gap-3 xl:col-span-3">
            <nav className="flex items-center gap-5" aria-label="Social links">
              {channels.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  target={channel.id === "email" ? undefined : "_blank"}
                  rel={channel.id === "email" ? undefined : "noopener noreferrer"}
                  className="rounded-sm p-1 transition-colors hover:text-white focus-visible:ring-2"
                  style={{ color: "var(--text-muted)" }}
                  aria-label={`Connect on ${channel.label}`}
                >
                  {channel.icon}
                </a>
              ))}
            </nav>
            <p className="font-mono text-xs text-center" style={{ color: "var(--text-muted)" }}>
              Built and maintained by{" "}
              <button
                type="button"
                className="underline underline-offset-2 transition-colors hover:text-white focus-visible:ring-2"
                style={{ color: "var(--text-primary)" }}
                onClick={() => setProfileOpen(true)}
              >
                Vishal Kumar
              </button>
            </p>
          </div>

          <div className="col-span-full grid h-48 grid-cols-2 gap-3 overflow-hidden xl:col-span-2">
            <div className="relative min-w-0 overflow-hidden rounded-xl">
              <Image
                src="/hp-victus-15.jpg"
                alt="HP Victus 15 laptop"
                width={736}
                height={976}
                className="h-full w-full object-cover"
                unoptimized
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 pb-3 pt-8">
                <span className="font-display text-sm font-bold text-white">HP Victus 15</span>
              </div>
            </div>
            <div className="relative min-w-0 overflow-hidden rounded-xl">
              <Image
                src="/realme-airbuds-7-pro.jpg"
                alt="Realme Airbuds 7 Pro"
                width={736}
                height={552}
                className="h-full w-full object-cover"
                unoptimized
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 pb-3 pt-8">
                <span className="font-display text-sm font-bold text-white">Realme Airbuds 7 Pro</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <dialog
        ref={detailsDialogRef}
        className="w-[calc(100%-2rem)] max-w-md max-h-[85dvh] m-auto overflow-auto rounded-xl border p-0 shadow-2xl backdrop:bg-black/75"
        style={{ background: "#111214", color: "var(--text-primary)", borderColor: "rgba(255,255,255,0.12)" }}
        aria-labelledby="profile-dialog-title"
        onClose={() => setProfileOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
          <h3
            id="profile-dialog-title"
            className="font-display text-sm"
            style={{ color: "var(--text-primary)" }}
          >
            VISHAL KUMAR
          </h3>
          <button
            type="button"
            className="rounded-sm p-1 focus-visible:ring-2"
            style={{ color: "var(--text-muted)" }}
            aria-label="Close details"
            onClick={() => setProfileOpen(false)}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="p-4">
          <Image
            src="/electron.png"
            alt="VISHAL KUMAR"
            width={1920}
            height={2180}
            className="max-h-[70dvh] w-full rounded-md object-contain"
            unoptimized
          />
        </div>
      </dialog>
    </section>
  );
}
