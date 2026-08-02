"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { GraduationCap, Calendar, Percent } from "lucide-react";
import { education } from "@/data/resume";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.55 },
  }),
};

export default function EducationSection() {
  return (
    <section id="education" className="section-padding bg-[var(--bg)] relative">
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
            Education
            <span className="w-6 h-px bg-[var(--sap-blue)] inline-block" />
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--text-primary)] tracking-tight">
            Academic <span className="gradient-text">Background</span>
          </h2>
        </motion.div>

        {/* Education card */}
        {education.map((edu, i) => (
          <motion.div
            key={edu.id}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            custom={i + 1}
            className="max-w-3xl mx-auto"
          >
            <motion.div
              whileHover={{ y: -4 }}
              className="card-premium rounded-2xl p-8 relative overflow-hidden"
            >
              {/* Top gradient */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--sap-blue)] via-[var(--accent-cyan)] to-violet-500" />

              <div className="flex flex-col sm:flex-row gap-6">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
                    <GraduationCap size={28} className="text-white" />
                  </div>
                </div>

                {/* Details */}
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-lg font-black text-[var(--text-primary)]">{edu.degree}</h3>
                      <p className="text-[var(--sap-blue)] font-semibold mt-0.5">{edu.field}</p>
                    </div>

                    {/* Grade badge */}
                    <div className="flex items-center gap-1.5 px-4 py-2 rounded-xl glass border border-emerald-500/20 bg-emerald-500/5">
                      <Percent size={14} className="text-emerald-500" />
                      <span className="text-emerald-500 font-black text-lg">{edu.percentage}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-[var(--text-primary)]">{edu.institution}</p>
                    <p className="text-xs text-[var(--text-muted)]">{edu.affiliation}</p>
                    <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mt-3">
                      <Calendar size={12} className="text-[var(--sap-blue)]" />
                      <span>
                        {edu.startYear} – {edu.endYear}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-[var(--text-muted)]" />
                      <span className="font-medium text-emerald-500">{edu.grade}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}



