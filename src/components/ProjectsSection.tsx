"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  BarChart3,
  Globe,
  Settings,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import { projects } from "@/data/resume";

const iconMap: Record<string, React.ElementType> = {
  chart: BarChart3,
  globe: Globe,
  settings: Settings,
};

const colorMap: Record<string, { bg: string; border: string; glow: string; badge: string }> = {
  blue: {
    bg: "from-blue-500/10 to-blue-600/5",
    border: "border-blue-500/20",
    glow: "group-hover:shadow-[0_20px_60px_rgba(59,130,246,0.15)]",
    badge: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  },
  purple: {
    bg: "from-violet-500/10 to-violet-600/5",
    border: "border-violet-500/20",
    glow: "group-hover:shadow-[0_20px_60px_rgba(139,92,246,0.15)]",
    badge: "bg-violet-500/10 text-violet-500 border-violet-500/20",
  },
  cyan: {
    bg: "from-cyan-500/10 to-cyan-600/5",
    border: "border-cyan-500/20",
    glow: "group-hover:shadow-[0_20px_60px_rgba(6,182,212,0.15)]",
    badge: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20",
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6 },
  }),
};

export default function ProjectsSection() {
  return (
    <section id="projects" className="section-padding bg-[var(--bg)] relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(0,102,204,0.025)] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            Key Projects
            <span className="w-6 h-px bg-[var(--sap-blue)] inline-block" />
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--text-primary)] tracking-tight">
            Projects with{" "}
            <span className="gradient-text">Real Impact</span>
          </h2>
          <p className="mt-4 text-[var(--text-secondary)] max-w-xl mx-auto">
            Every project delivered measurable business value — from preventing billing errors to ensuring upgrade readiness.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => {
            const Icon = iconMap[project.icon] ?? Zap;
            const colors = colorMap[project.color] ?? colorMap.blue;

            return (
              <motion.div
                key={project.id}
                id={`project-${project.id}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                custom={i + 1}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.25 }}
                className={`group relative card-premium rounded-2xl overflow-hidden border ${colors.border} ${colors.glow} transition-all duration-300 flex flex-col`}
              >
                {/* Card gradient top */}
                <div className={`absolute top-0 left-0 right-0 h-24 bg-gradient-to-b ${colors.bg} pointer-events-none`} />

                <div className="relative p-6 flex flex-col h-full">
                  {/* Icon + Title */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className={`w-11 h-11 rounded-xl border ${colors.border} flex items-center justify-center flex-shrink-0 bg-[var(--bg-card)]`}>
                      <Icon size={20} className={`${project.color === "blue" ? "text-blue-500" : project.color === "purple" ? "text-violet-500" : "text-cyan-500"}`} />
                    </div>
                    <div>
                      <h3 className="font-bold text-[var(--text-primary)] text-sm leading-tight">{project.title}</h3>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-4 flex-1">
                    <div>
                      <p className="text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <Target size={10} /> Objective
                      </p>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{project.objective}</p>
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <TrendingUp size={10} /> Business Value
                      </p>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{project.businessValue}</p>
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <Zap size={10} /> Key Accomplishment
                      </p>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed font-medium">{project.keyAccomplishment}</p>
                    </div>
                  </div>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-[var(--border)]">
                    {project.technologies.map((tech) => (
                      <span key={tech} className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold border ${colors.badge}`}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}



