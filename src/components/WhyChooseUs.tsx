"use client";

import React from "react";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { WHY_CHOOSE_US, WHY_CHOOSE_US_SECTION } from "../data/whyChooseUs";
import { LucideIcon } from "./LucideIcon";

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-choose-us" className="py-20 md:py-28 bg-white dark:bg-[#030712] relative overflow-hidden transition-colors duration-300">
      
      {/* Background radial effects */}
      <div className="absolute top-[20%] left-[-15%] w-[35rem] h-[35rem] bg-indigo-50/15 dark:bg-indigo-950/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Title Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-[#4F46E5] dark:text-[#C7D2FE] border border-indigo-150 dark:border-indigo-900/50 rounded-full text-xs font-semibold"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#4F46E5] dark:text-purple-400" />
            <span>{WHY_CHOOSE_US_SECTION.badge}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold font-display text-gray-900 dark:text-white tracking-tight leading-tight"
          >
            {WHY_CHOOSE_US_SECTION.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm text-gray-500 dark:text-slate-400 max-w-lg mx-auto"
          >
            {WHY_CHOOSE_US_SECTION.subtitle}
          </motion.p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE_US.map((feature, idx) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-white/50 dark:bg-[#111827]/50 backdrop-blur-md p-6 md:p-8 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-2xs hover:shadow-lg hover:border-indigo-150 dark:hover:border-slate-700 transition-all duration-300 group"
            >
              {/* Icon Container */}
              <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-slate-850 text-[#4F46E5] dark:text-indigo-400 flex items-center justify-center mb-5 border border-indigo-100/50 dark:border-slate-800/40 group-hover:scale-110 transition-transform duration-300 shadow-2xs">
                <LucideIcon name={feature.iconName} className="w-5.5 h-5.5" />
              </div>

              <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2 font-display tracking-tight group-hover:text-[#4F46E5] dark:group-hover:text-indigo-400 transition-colors">
                {feature.title}
              </h3>

              <p className="text-xs md:text-sm text-gray-500 dark:text-slate-405 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
