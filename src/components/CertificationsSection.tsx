"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Award, BadgeCheck, ExternalLink } from "lucide-react";
import { certifications } from "@/data/resume";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.55 },
  }),
};

export default function CertificationsSection() {
  return (
    <section id="certifications" className="section-padding bg-[var(--bg)] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(0,102,204,0.025)] to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[var(--sap-blue)] opacity-[0.03] blur-[120px] pointer-events-none" />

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
            Certifications
            <span className="w-6 h-px bg-[var(--sap-blue)] inline-block" />
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--text-primary)] tracking-tight">
            SAP <span className="gradient-text">Certified</span>
          </h2>
          <p className="mt-4 text-[var(--text-secondary)] max-w-xl mx-auto">
            Officially certified by SAP in S/4HANA Cloud Public Edition — covering sales, output management, and test automation.
          </p>
        </motion.div>

        {/* Certs grid */}
        <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.id}
              id={cert.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              custom={i + 1}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ duration: 0.25 }}
              className="group card-premium rounded-2xl p-6 relative overflow-hidden cursor-default"
            >
              {/* Shimmer on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 shimmer-effect pointer-events-none" />

              {/* Top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--sap-blue)] via-[var(--accent-cyan)] to-transparent" />

              <div className="flex items-start gap-4">
                {/* Badge */}
                <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 border border-blue-500/20 flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(0,102,204,0.3)] transition-shadow duration-300">
                  <div className="relative">
                    <Award size={24} className="text-[var(--sap-blue)]" />
                    <BadgeCheck
                      size={12}
                      className="absolute -bottom-1 -right-1 text-emerald-500"
                    />
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-500/10 text-[var(--sap-blue)] border border-blue-500/20 mb-2">
                    {cert.category}
                  </span>
                  <h3 className="text-sm font-bold text-[var(--text-primary)] leading-tight mb-2">
                    {cert.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[var(--text-muted)] font-medium">by {cert.issuer}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* SAP logo-style badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 flex justify-center"
        >
          <div className="glass border border-[var(--glass-border)] rounded-2xl px-8 py-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-[var(--sap-blue)] flex items-center justify-center">
              <span className="text-white font-black text-xs">SAP</span>
            </div>
            <div>
              <p className="text-sm font-bold text-[var(--text-primary)]">SAP S/4HANA Cloud Public Edition</p>
              <p className="text-xs text-[var(--text-muted)]">4 Certifications Earned</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}



