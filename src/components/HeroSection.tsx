"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { Download, Mail, ArrowDown, MapPin } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import { personal } from "@/data/resume";

const TYPED_STRINGS = [
  "SAP OTC Functional Consultant",
  "SAP S/4HANA SD Expert",
  "SAP C4C Specialist",
  "Order-to-Cash Consultant",
];

function TypeWriter() {
  const [current, setCurrent] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) {
      const t = setTimeout(() => setPaused(false), 1400);
      return () => clearTimeout(t);
    }

    const str = TYPED_STRINGS[current];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting) {
      if (displayed.length < str.length) {
        timeout = setTimeout(() => setDisplayed(str.slice(0, displayed.length + 1)), 65);
      } else {
        timeout = setTimeout(() => setDeleting(true), 1800);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(str.slice(0, displayed.length - 1)), 35);
      } else {
        setDeleting(false);
        setPaused(true);
        setCurrent((c) => (c + 1) % TYPED_STRINGS.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, current, paused]);

  return (
    <span className="gradient-text font-bold">
      {displayed}
      <span className="animate-pulse text-[var(--sap-blue)]">|</span>
    </span>
  );
}

// Floating particle
function Particle({ style }: { style: React.CSSProperties }) {
  return (
    <div
      className="particle absolute rounded-full pointer-events-none"
      style={style}
    />
  );
}

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  style: {
    width: `${Math.random() * 4 + 2}px`,
    height: `${Math.random() * 4 + 2}px`,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    background:
      i % 3 === 0
        ? "rgba(0,102,204,0.6)"
        : i % 3 === 1
        ? "rgba(0,212,255,0.5)"
        : "rgba(255,255,255,0.3)",
    "--duration": `${Math.random() * 6 + 5}s`,
    "--delay": `${Math.random() * 4}s`,
  } as React.CSSProperties,
}));

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--bg)]"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--bg)]" />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[var(--sap-blue)] opacity-[0.04] blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[var(--accent-cyan)] opacity-[0.03] blur-[100px] pointer-events-none" />

      {/* Particles */}
      {PARTICLES.map((p) => (
        <Particle key={p.id} style={p.style} />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text Content */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            style={{ opacity }}
          >
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-[var(--glass-border)] text-xs font-semibold tracking-widest uppercase text-[var(--sap-blue)] mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Available for Full-Time Roles
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight text-[var(--text-primary)] mb-4 leading-[1.05]"
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text">Anjum</span>
              <br className="hidden sm:block" /> Thasleema
            </motion.h1>

            {/* Typewriter */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-xl sm:text-2xl lg:text-3xl font-semibold text-[var(--text-secondary)] mb-6 min-h-[2.5rem]"
            >
              <TypeWriter />
            </motion.p>

            {/* Summary */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.65 }}
              className="text-base lg:text-lg text-[var(--text-secondary)] max-w-2xl mb-6 leading-relaxed"
            >
              {personal.summary.slice(0, 200)}…
            </motion.p>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.75 }}
              className="flex items-center justify-center lg:justify-start gap-2 text-sm text-[var(--text-muted)] mb-8"
            >
              <MapPin size={14} className="text-[var(--sap-blue)]" />
              <span>{personal.location}</span>
              <span className="w-1 h-1 rounded-full bg-[var(--text-muted)]" />
              <span>Open to Remote &amp; Relocation</span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3"
            >
              <motion.a
                href="/resume.pdf"
                download
                id="hero-download-resume"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-700 bg-[var(--sap-blue)] text-white shadow-lg hover:bg-[var(--sap-blue-light)] hover:shadow-[0_8px_30px_var(--sap-blue-glow)] transition-all duration-300 w-full sm:w-auto justify-center"
              >
                <Download size={16} />
                Download Resume
              </motion.a>

              <motion.a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-linkedin"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-600 glass border border-[var(--glass-border)] text-[var(--text-primary)] hover:border-[var(--sap-blue)] transition-all duration-300 w-full sm:w-auto justify-center"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#0077B5]">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </motion.a>

              <motion.a
                href="#contact"
                id="hero-contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-600 border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--sap-blue)] transition-all duration-300 w-full sm:w-auto justify-center"
              >
                <Mail size={16} />
                Contact Me
              </motion.a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
              className="mt-10 flex items-center justify-center lg:justify-start gap-8"
            >
              {[
                { value: "1+", label: "Years Exp." },
                { value: "20+", label: "Defects Found" },
                { value: "3", label: "Global Regions" },
                { value: "4", label: "Certifications" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-xl font-black gradient-text">{stat.value}</p>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5 whitespace-nowrap">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Photo */}
          <motion.div
            className="flex-shrink-0 relative"
            style={{ y: photoY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            {/* Outer rotating ring */}
            <div className="absolute inset-[-12px] rounded-full border border-dashed border-[var(--sap-blue)] opacity-20 animate-[spin-slow_20s_linear_infinite]" />

            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-[var(--sap-blue)] opacity-[0.12] blur-3xl scale-110" />

            {/* Image container */}
            <motion.div
              className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden ring-4 ring-[var(--sap-blue)] ring-offset-8 ring-offset-[var(--bg)]"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src={personal.photo}
                alt="Attar Anjum Thasleema — SAP OTC Functional Consultant"
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 640px) 256px, (max-width: 1024px) 320px, 384px"
              />
            </motion.div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -left-8 top-1/4 glass border border-[var(--glass-border)] rounded-xl px-3 py-2 shadow-lg"
            >
              <p className="text-xs font-bold text-[var(--text-primary)]">SAP Certified</p>
              <p className="text-[10px] text-[var(--sap-blue)] font-semibold">S/4HANA Cloud PE</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-8 bottom-1/4 glass border border-[var(--glass-border)] rounded-xl px-3 py-2 shadow-lg"
            >
              <p className="text-xs font-bold text-[var(--text-primary)]">🌏 Global OTC</p>
              <p className="text-[10px] text-[var(--text-muted)]">EU · NZ · AU</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-[var(--text-muted)] tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={16} className="text-[var(--sap-blue)]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}


