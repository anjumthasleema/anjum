"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  User,
  MessageSquare,
} from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import { personal } from "@/data/resume";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.55 },
  }),
};

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: personal.email,
    href: `mailto:${personal.email}`,
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Phone,
    label: "Phone",
    value: personal.phone,
    href: `tel:${personal.phone}`,
    color: "from-emerald-500 to-emerald-600",
  },
  {
    icon: FaLinkedinIn,
    label: "LinkedIn",
    value: "linkedin.com/in/anjumthasleema",
    href: personal.linkedin,
    color: "from-[#0077B5] to-[#005fa3]",
  },
  {
    icon: MapPin,
    label: "Location",
    value: personal.location,
    href: null,
    color: "from-violet-500 to-violet-600",
  },
];

type FormState = { name: string; email: string; subject: string; message: string };
type Status = "idle" | "sending" | "sent";

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Simulated submission — connect to a backend/email service as needed
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  };

  return (
    <section id="contact" className="section-padding bg-[var(--bg)] relative overflow-hidden">
      {/* Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-[var(--sap-blue)] opacity-[0.04] blur-[120px] pointer-events-none" />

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
            Contact
            <span className="w-6 h-px bg-[var(--sap-blue)] inline-block" />
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--text-primary)] tracking-tight">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="mt-4 text-[var(--text-secondary)] max-w-lg mx-auto">
            Open to full-time SAP OTC roles, consulting opportunities, and collaborations. Reach out and let&apos;s talk.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left — contact info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-4"
          >
            <motion.div variants={fadeUp} custom={1}>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mb-6">Get in Touch</h3>
            </motion.div>

            {contactItems.map((item, i) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                custom={i + 2}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    id={`contact-${item.label.toLowerCase()}`}
                    className="flex items-center gap-4 p-4 rounded-2xl card-premium hover:border-[rgba(0,102,204,0.3)] transition-all duration-200 group"
                  >
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform`}>
                      <item.icon size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-[var(--text-muted)] font-medium">{item.label}</p>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{item.value}</p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-4 p-4 rounded-2xl card-premium">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 shadow-md`}>
                      <item.icon size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-[var(--text-muted)] font-medium">{item.label}</p>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{item.value}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* Right — contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="card-premium rounded-2xl p-7 lg:p-8 relative overflow-hidden">
              {/* Accent top */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--sap-blue)] via-[var(--accent-cyan)] to-transparent" />

              <h3 className="text-lg font-bold text-[var(--text-primary)] mb-6">Send a Message</h3>

              {status === "sent" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-4">
                    <CheckCircle2 size={28} className="text-emerald-500" />
                  </div>
                  <h4 className="text-lg font-bold text-[var(--text-primary)] mb-2">Message Sent!</h4>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Thank you for reaching out. I&apos;ll get back to you shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name + Email */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1.5">Your Name</label>
                      <div className="relative">
                        <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                        <input
                          type="text"
                          name="name"
                          id="contact-name"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="John Smith"
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm bg-[var(--bg)] border border-[var(--border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--sap-blue)] transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1.5">Email Address</label>
                      <div className="relative">
                        <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                        <input
                          type="email"
                          name="email"
                          id="contact-email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="john@company.com"
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm bg-[var(--bg)] border border-[var(--border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--sap-blue)] transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1.5">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      id="contact-subject"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="SAP OTC Consultant Role Inquiry"
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-[var(--bg)] border border-[var(--border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--sap-blue)] transition-colors"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1.5">Message</label>
                    <div className="relative">
                      <MessageSquare size={14} className="absolute left-3 top-3 text-[var(--text-muted)]" />
                      <textarea
                        name="message"
                        id="contact-message"
                        required
                        rows={4}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell me about the opportunity..."
                        className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm bg-[var(--bg)] border border-[var(--border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--sap-blue)] transition-colors resize-none"
                      />
                    </div>
                  </div>

                  <motion.button
                    type="submit"
                    id="contact-submit"
                    disabled={status === "sending"}
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-700 bg-[var(--sap-blue)] text-white hover:bg-[var(--sap-blue-light)] hover:shadow-[0_8px_24px_var(--sap-blue-glow)] transition-all duration-300 disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </motion.button>

                  <p className="text-[10px] text-center text-[var(--text-muted)]">
                    This form is for UI demonstration. Connect backend as needed.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}



