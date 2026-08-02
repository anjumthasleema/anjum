"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  ArrowRightCircle,
  Package,
  Cloud,
  CheckCircle,
  BarChart,
} from "lucide-react";
import { services } from "@/data/resume";

const iconMap: Record<string, React.ElementType> = {
  "arrow-right-circle": ArrowRightCircle,
  package: Package,
  cloud: Cloud,
  "check-circle": CheckCircle,
  "bar-chart": BarChart,
};

const colors = [
  "from-blue-500 to-blue-600",
  "from-violet-500 to-violet-600",
  "from-cyan-500 to-cyan-600",
  "from-amber-500 to-amber-600",
  "from-emerald-500 to-emerald-600",
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.55 },
  }),
};

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding bg-[var(--bg)] relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(0,102,204,0.02)] to-transparent pointer-events-none" />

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
            Services
            <span className="w-6 h-px bg-[var(--sap-blue)] inline-block" />
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--text-primary)] tracking-tight">
            What I <span className="gradient-text">Deliver</span>
          </h2>
          <p className="mt-4 text-[var(--text-secondary)] max-w-lg mx-auto">
            Specialized SAP consulting services backed by hands-on experience in enterprise-scale implementations.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] ?? ArrowRightCircle;
            const gradient = colors[i % colors.length];

            return (
              <motion.div
                key={service.id}
                id={`service-${service.id}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                custom={i + 1}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
                className="card-premium rounded-2xl p-6 group cursor-default relative overflow-hidden"
              >
                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-[0.04] transition-opacity duration-300 from-blue-500 to-transparent pointer-events-none" />

                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={22} className="text-white" />
                </div>

                <h3 className="text-base font-bold text-[var(--text-primary)] mb-2">{service.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}



