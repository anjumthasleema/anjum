"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { experience } from "@/data/resume";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6 },
  }),
};

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-padding bg-[var(--bg)] relative">
      {/* Alternating bg */}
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
            Work Experience
            <span className="w-6 h-px bg-[var(--sap-blue)] inline-block" />
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--text-primary)] tracking-tight">
            Professional{" "}
            <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden lg:block absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--sap-blue)] via-[rgba(0,102,204,0.3)] to-transparent" />

          {experience.map((job, idx) => (
            <motion.div
              key={job.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              custom={idx + 1}
              className="relative lg:pl-24 mb-8"
            >
              {/* Timeline dot */}
              <div className="hidden lg:flex absolute left-4 top-8 w-8 h-8 rounded-full bg-[var(--sap-blue)] items-center justify-center shadow-[0_0_0_4px_var(--bg),0_0_0_6px_var(--sap-blue)] z-10">
                <Briefcase size={14} className="text-white" />
              </div>

              {/* Card */}
              <motion.div
                whileHover={{ y: -3, boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }}
                transition={{ duration: 0.2 }}
                className="card-premium p-6 lg:p-8 rounded-2xl"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <div>
                    {/* Company logo placeholder */}
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-xl glass border border-[var(--border)] flex items-center justify-center font-black text-lg text-[var(--sap-blue)]">
                        PB
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[var(--text-primary)]">{job.role}</h3>
                        <p className="text-[var(--sap-blue)] font-semibold text-sm">{job.company}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 text-xs text-[var(--text-muted)]">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={12} />
                        {job.startDate} — {job.endDate}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={12} />
                        {job.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      {job.type}
                    </span>
                  </div>
                </div>

                {/* Responsibilities */}
                <div className="mb-6">
                  <h4 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-4">Key Responsibilities & Achievements</h4>
                  <ul className="space-y-3">
                    {job.responsibilities.map((resp, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.07 }}
                        className="flex items-start gap-3 text-sm text-[var(--text-secondary)] leading-relaxed"
                      >
                        <CheckCircle2 size={16} className="text-[var(--sap-blue)] flex-shrink-0 mt-0.5" />
                        {resp}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {job.technologies.map((tech) => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}



