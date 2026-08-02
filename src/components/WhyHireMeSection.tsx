"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Award, Globe, Search, Users } from "lucide-react";
import { whyHireMe } from "@/data/resume";

const iconMap: Record<string, React.ElementType> = {
  award: Award,
  globe: Globe,
  search: Search,
  users: Users,
};

const cardConfigs = [
  { gradient: "from-blue-500 to-blue-600", glow: "rgba(59,130,246,0.2)" },
  { gradient: "from-emerald-500 to-emerald-600", glow: "rgba(16,185,129,0.2)" },
  { gradient: "from-amber-500 to-amber-600", glow: "rgba(245,158,11,0.2)" },
  { gradient: "from-violet-500 to-violet-600", glow: "rgba(139,92,246,0.2)" },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.55 },
  }),
};

export default function WhyHireMeSection() {
  return (
    <section id="why-hire-me" className="section-padding bg-[var(--bg)] relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(0,102,204,0.025)] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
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
            Why Hire Me
            <span className="w-6 h-px bg-[var(--sap-blue)] inline-block" />
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--text-primary)] tracking-tight">
            The Case for{" "}
            <span className="gradient-text">Anjum</span>
          </h2>
          <p className="mt-4 text-[var(--text-secondary)] max-w-xl mx-auto">
            Four compelling reasons why I&apos;m the right SAP OTC Consultant for your team.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {whyHireMe.map((item, i) => {
            const Icon = iconMap[item.icon] ?? Award;
            const config = cardConfigs[i % cardConfigs.length];

            return (
              <motion.div
                key={item.id}
                id={`why-${item.id}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                custom={i + 1}
                whileHover={{
                  y: -8,
                  boxShadow: `0 24px 60px ${config.glow}`,
                }}
                transition={{ duration: 0.25 }}
                className="card-premium rounded-2xl p-7 relative overflow-hidden cursor-default"
              >
                {/* Number watermark */}
                <div className="absolute top-4 right-5 text-6xl font-black text-[var(--text-primary)] opacity-[0.03] select-none pointer-events-none">
                  0{i + 1}
                </div>

                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${config.gradient} flex items-center justify-center mb-5 shadow-lg`}>
                  <Icon size={26} className="text-white" />
                </div>

                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-3">{item.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex justify-center"
        >
          <a
            href="#contact"
            id="why-hire-me-cta"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-primary"
          >
            Let&apos;s Work Together →
          </a>
        </motion.div>
      </div>
    </section>
  );
}



