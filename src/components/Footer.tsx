"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Heart } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import { personal } from "@/data/resume";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[var(--border)] bg-[var(--bg)]">
      {/* Top gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--sap-blue)] to-transparent opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[var(--sap-blue)] flex items-center justify-center">
                <span className="text-white font-black text-xs">AT</span>
              </div>
              <div>
                <p className="text-sm font-bold text-[var(--text-primary)]">{personal.name}</p>
                <p className="text-xs text-[var(--text-muted)]">{personal.title}</p>
              </div>
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed max-w-xs">
              SAP OTC Functional Consultant specializing in SAP S/4HANA SD and SAP C4C, supporting global enterprise operations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-4">Quick Links</h4>
            <div className="grid grid-cols-2 gap-1.5">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-xs text-[var(--text-secondary)] hover:text-[var(--sap-blue)] transition-colors py-0.5 animated-underline"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-4">Contact</h4>
            <div className="space-y-2.5">
              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-2 text-xs text-[var(--text-secondary)] hover:text-[var(--sap-blue)] transition-colors"
              >
                <Mail size={12} className="flex-shrink-0" />
                {personal.email}
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-[var(--text-secondary)] hover:text-[var(--sap-blue)] transition-colors"
              >
                <FaLinkedinIn className="flex-shrink-0 w-3 h-3" />
                LinkedIn Profile
              </a>
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <MapPin size={12} className="flex-shrink-0" />
                {personal.location}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-[var(--text-muted)]">
            © {year} Attar Anjum Thasleema. All rights reserved.
          </p>
          <p className="text-xs text-[var(--text-muted)] flex items-center gap-1.5">
            Built with <Heart size={10} className="text-red-500 fill-red-500" /> using Next.js 15 & Framer Motion
          </p>
        </motion.div>
      </div>
    </footer>
  );
}


