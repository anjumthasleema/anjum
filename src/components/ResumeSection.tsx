"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Download, FileText, Eye } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function ResumeSection() {
  return (
    <section id="resume" className="section-padding bg-[var(--bg)] relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(0,102,204,0.025)] to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="text-center mb-12"
        >
          <p className="section-label">
            <span className="w-6 h-px bg-[var(--sap-blue)] inline-block" />
            Resume
            <span className="w-6 h-px bg-[var(--sap-blue)] inline-block" />
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--text-primary)] tracking-tight">
            My <span className="gradient-text">Resume</span>
          </h2>
          <p className="mt-4 text-[var(--text-secondary)] max-w-lg mx-auto">
            View or download my complete professional resume.
          </p>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-3 justify-center mb-8"
        >
          <motion.a
            href="/resume.pdf"
            download="Attar_Anjum_Thasleema_SAP_Resume.pdf"
            id="resume-download-btn"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-700 bg-[var(--sap-blue)] text-white shadow-lg hover:bg-[var(--sap-blue-light)] hover:shadow-[0_8px_30px_var(--sap-blue-glow)] transition-all duration-300"
          >
            <Download size={16} />
            Download Resume (PDF)
          </motion.a>

          <motion.a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            id="resume-view-btn"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-600 glass border border-[var(--glass-border)] text-[var(--text-primary)] hover:border-[var(--sap-blue)] transition-all duration-300"
          >
            <Eye size={16} />
            View Full Screen
          </motion.a>
        </motion.div>

        {/* PDF embed */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="card-premium rounded-2xl overflow-hidden"
        >
          {/* Header bar */}
          <div className="flex items-center gap-3 px-5 py-3.5 border-b border-[var(--border)] bg-[var(--bg-card)]">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
            </div>
            <div className="flex items-center gap-2 flex-1 justify-center">
              <FileText size={14} className="text-[var(--text-muted)]" />
              <span className="text-xs text-[var(--text-muted)] font-medium">
                Attar_Anjum_Thasleema_SAP_Resume.pdf
              </span>
            </div>
          </div>

          {/* iFrame */}
          <div className="relative" style={{ paddingBottom: "129.4%", height: 0 }}>
            <iframe
              src="/resume.pdf#toolbar=0&navpanes=0&scrollbar=0"
              className="absolute inset-0 w-full h-full"
              title="Attar Anjum Thasleema — SAP OTC Functional Consultant Resume"
              loading="lazy"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}



