"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { User, Target, TrendingUp, Globe } from "lucide-react";
import { personal } from "@/data/resume";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6 },
  }),
};

const strengths = [
  {
    icon: Target,
    title: "Precision-Driven",
    description:
      "Structured test design that caught 20+ production defects — preventing billing errors before they reached customers.",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Globe,
    title: "Global Experience",
    description:
      "Hands-on SAP OTC operations spanning Europe, New Zealand, and Australia — multi-regional, enterprise-scale.",
    color: "from-cyan-500 to-cyan-600",
  },
  {
    icon: TrendingUp,
    title: "Business-Minded",
    description:
      "Every configuration choice is tied to a business outcome — from commission accuracy to post-upgrade readiness.",
    color: "from-violet-500 to-violet-600",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-padding bg-[var(--bg)] relative overflow-hidden">
      {/* Subtle bg */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(0,102,204,0.02)] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          custom={0}
          className="text-center mb-16"
        >
          <p className="section-label">
            <span className="w-6 h-px bg-[var(--sap-blue)] inline-block" />
            About Me
            <span className="w-6 h-px bg-[var(--sap-blue)] inline-block" />
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--text-primary)] tracking-tight">
            The Story Behind the{" "}
            <span className="gradient-text">Consultant</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="space-y-5"
            >
              <motion.div variants={fadeUp} custom={1} className="glass border border-[var(--glass-border)] rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[var(--sap-blue)] flex items-center justify-center">
                    <User size={18} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">Professional Summary</h3>
                </div>
                <p className="text-[var(--text-secondary)] leading-relaxed text-sm lg:text-base">
                  {personal.summary}
                </p>
              </motion.div>

              {/* Journey */}
              <motion.div variants={fadeUp} custom={2}>
                <h3 className="text-base font-bold text-[var(--text-primary)] mb-3">My Journey</h3>
                <div className="space-y-4 border-l-2 border-[var(--sap-blue)] border-opacity-30 pl-5">
                  <div className="relative">
                    <div className="absolute -left-[1.45rem] top-1 w-3 h-3 rounded-full bg-[var(--sap-blue)] ring-4 ring-[var(--bg)]" />
                    <p className="text-xs text-[var(--sap-blue)] font-semibold mb-1">2021 – 2025</p>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">B.Tech CSE — 92% (JNTUA)</p>
                    <p className="text-xs text-[var(--text-muted)]">Built a strong foundation in Computer Science engineering</p>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[1.45rem] top-1 w-3 h-3 rounded-full bg-emerald-500 ring-4 ring-[var(--bg)]" />
                    <p className="text-xs text-emerald-500 font-semibold mb-1">Aug 2025 – Present</p>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">SAP OTC Consultant — Pitney Bowes India</p>
                    <p className="text-xs text-[var(--text-muted)]">Supporting global SAP operations across 3 continents</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right — strength cards */}
          <div className="space-y-4">
            {strengths.map((item, i) => (
              <motion.div
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                custom={i + 2}
                whileHover={{ x: 6 }}
                className="card-premium p-5 flex gap-4 items-start cursor-default"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                  <item.icon size={22} className="text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-[var(--text-primary)] mb-1">{item.title}</h4>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}



