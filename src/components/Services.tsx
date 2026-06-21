"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { SERVICES, SERVICES_SECTION } from "../data/services";
import { LucideIcon } from "./LucideIcon";

interface ServicesProps {
  onLearnMore: (serviceId: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onLearnMore }) => {
  return (
    <section id="services" className="py-20 md:py-28 bg-[#090D16]/5 dark:bg-[#090D16]/40 relative overflow-hidden border-t border-b border-gray-200/50 dark:border-slate-800/50 transition-colors duration-300">
      
      {/* Glow Backdrops */}
      <div className="absolute top-[30%] right-[-10%] w-[32rem] h-[32rem] bg-indigo-50/20 dark:bg-indigo-950/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[32rem] h-[32rem] bg-purple-50/15 dark:bg-purple-950/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-[#4F46E5] dark:text-[#C7D2FE] border border-indigo-150 dark:border-indigo-900/50 rounded-full text-xs font-semibold"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#4F46E5] dark:text-purple-400" />
            <span>{SERVICES_SECTION.badge}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold font-display text-gray-900 dark:text-white tracking-tight leading-tight"
          >
            {SERVICES_SECTION.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm text-gray-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            {SERVICES_SECTION.subtitle}
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white dark:bg-[#111827]/80 backdrop-blur-md p-6 md:p-8 rounded-3xl border border-gray-200 dark:border-slate-800/80 shadow-2xs hover:shadow-lg hover:border-indigo-150 dark:hover:border-slate-700/80 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Dynamic card glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/0 via-indigo-50/0 to-indigo-500/2 dark:to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div>
                {/* Icon Circle wrapper */}
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-slate-850 text-[#4F46E5] dark:text-indigo-400 flex items-center justify-center mb-6 border border-indigo-100/50 dark:border-slate-800/60 group-hover:scale-110 transition-transform duration-300 shadow-2xs">
                  <LucideIcon name={service.iconName} className="w-6 h-6" />
                </div>

                <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-3 font-display tracking-tight group-hover:text-[#4F46E5] dark:group-hover:text-indigo-400 transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs md:text-sm text-gray-500 dark:text-slate-400 leading-relaxed mb-6 font-normal">
                  {service.description}
                </p>

                {/* Bullets List */}
                <ul className="space-y-3 mb-8">
                  {service.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-xs text-gray-650 dark:text-slate-350 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-450 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action trigger button */}
              <button
                onClick={() => onLearnMore(service.id)}
                className="w-full py-3 px-4 bg-gray-50 dark:bg-slate-900/65 group-hover:bg-gradient-to-r group-hover:from-[#4F46E5] group-hover:to-[#7C3AED] text-gray-600 dark:text-slate-300 group-hover:text-white border border-gray-200 dark:border-slate-800 group-hover:border-transparent text-xs font-bold rounded-xl transition-all duration-350 cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs group-hover:shadow-md"
              >
                <span>Request Details</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
