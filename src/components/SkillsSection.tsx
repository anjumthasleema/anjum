"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  Layers,
  Workflow,
  Briefcase,
  FlaskConical,
  Wrench,
  Users,
} from "lucide-react";
import { skills } from "@/data/resume";

const iconMap: Record<string, React.ElementType> = {
  layers: Layers,
  workflow: Workflow,
  briefcase: Briefcase,
  flask: FlaskConical,
  tool: Wrench,
  users: Users,
};

const colorMap: Record<string, { gradient: string; text: string; dot: string }> = {
  layers: { gradient: "from-blue-500 to-blue-600", text: "text-blue-500", dot: "bg-blue-500" },
  workflow: { gradient: "from-violet-500 to-violet-600", text: "text-violet-500", dot: "bg-violet-500" },
  briefcase: { gradient: "from-emerald-500 to-emerald-600", text: "text-emerald-500", dot: "bg-emerald-500" },
  flask: { gradient: "from-amber-500 to-amber-600", text: "text-amber-500", dot: "bg-amber-500" },
  tool: { gradient: "from-cyan-500 to-cyan-600", text: "text-cyan-500", dot: "bg-cyan-500" },
  users: { gradient: "from-rose-500 to-rose-600", text: "text-rose-500", dot: "bg-rose-500" },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.55 },
  }),
};

export default function SkillsSection() {
  const categories = Object.entries(skills);

  return (
    <section id="skills" className="section-padding bg-[var(--bg)] relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,102,204,0.02)] via-transparent to-transparent pointer-events-none" />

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
            Skills & Expertise
            <span className="w-6 h-px bg-[var(--sap-blue)] inline-block" />
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--text-primary)] tracking-tight">
            Core <span className="gradient-text">Competencies</span>
          </h2>
          <p className="mt-4 text-[var(--text-secondary)] max-w-xl mx-auto">
            A comprehensive skill set spanning SAP functional modules, business process expertise, testing rigor, and collaborative communication.
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map(([key, category], i) => {
            const Icon = iconMap[category.icon as string] ?? Layers;
            const color = colorMap[category.icon as string] ?? colorMap.layers;

            return (
              <motion.div
                key={key}
                id={`skill-${key}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                custom={i + 1}
                whileHover={{ y: -5, scale: 1.01 }}
                transition={{ duration: 0.2 }}
                className="card-premium rounded-2xl p-6 group cursor-default"
              >
                {/* Icon & Label */}
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${color.gradient} flex items-center justify-center shadow-lg`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <h3 className="font-bold text-[var(--text-primary)] text-sm">{category.label}</h3>
                </div>

                {/* Skill items */}
                <ul className="space-y-2.5">
                  {(category.items as readonly string[]).map((skill, j) => (
                    <motion.li
                      key={skill}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: j * 0.06 }}
                      className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]"
                    >
                      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${color.dot}`} />
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}



