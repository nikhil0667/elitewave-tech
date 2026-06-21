"use client";

import React from "react";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { PROCESS_STEPS, PROCESS_SECTION } from "../data/process";
import { LucideIcon } from "./LucideIcon";

export const Process: React.FC = () => {
  return (
    <section id="process" className="py-20 md:py-28 bg-white dark:bg-[#030712] relative overflow-hidden transition-colors duration-300">
      
      {/* Decorative side graphics */}
      <div className="absolute right-[-10%] top-[30%] w-[30rem] h-[30rem] bg-indigo-50/15 dark:bg-indigo-950/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-[#4F46E5] dark:text-[#C7D2FE] border border-indigo-150 dark:border-indigo-900/50 rounded-full text-xs font-semibold"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#4F46E5] dark:text-purple-400" />
            <span>{PROCESS_SECTION.badge}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold font-display text-gray-900 dark:text-white tracking-tight leading-tight"
          >
            {PROCESS_SECTION.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm text-gray-500 dark:text-slate-400"
          >
            {PROCESS_SECTION.subtitle}
          </motion.p>
        </div>

        {/* Process Steps Timeline (Timeline connectors styled using flex layout) */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical connection line for desktop */}
          <div className="absolute left-[50%] top-8 bottom-8 w-0.5 bg-gray-200 dark:bg-slate-800 hidden lg:block -translate-x-[50%]" />

          <div className="space-y-12 lg:space-y-16">
            {PROCESS_STEPS.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={step.stepNumber} 
                  className={`flex flex-col lg:flex-row items-center justify-between gap-8 relative ${
                    isEven ? "" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Left Column Spacer / Content */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.45 }}
                    className="w-full lg:w-[45%] flex flex-col justify-center"
                  >
                    <div className="bg-white/60 dark:bg-[#111827]/60 backdrop-blur-md p-6 md:p-8 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-2xs hover:shadow-md hover:border-indigo-150 dark:hover:border-slate-700 transition-all duration-300">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-bold font-mono tracking-widest text-[#4F46E5] dark:text-indigo-400 uppercase">
                          STAGE 0{step.stepNumber}
                        </span>
                        
                        {/* Mobile Number Badge */}
                        <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-slate-850 border border-indigo-100 dark:border-slate-750 text-[#4F46E5] dark:text-indigo-400 flex items-center justify-center font-bold text-sm lg:hidden">
                          {step.stepNumber}
                        </div>
                      </div>

                      <h3 className="text-lg md:text-xl font-bold font-display text-gray-900 dark:text-white mb-3">
                        {step.title}
                      </h3>

                      <p className="text-xs md:text-sm text-gray-500 dark:text-slate-400 leading-relaxed font-normal">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>

                  {/* Desktop Middle Timeline Circle */}
                  <div className="absolute left-[50%] top-[50%] -translate-x-[50%] -translate-y-[50%] z-20 hidden lg:flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15, type: "spring", stiffness: 200 }}
                      className="w-12 h-12 rounded-full bg-white dark:bg-[#030712] border-2 border-indigo-500 flex items-center justify-center shadow-lg hover:bg-gradient-to-r hover:from-[#4F46E5] hover:to-[#7C3AED] hover:text-white dark:hover:text-white text-gray-700 dark:text-slate-300 transition-colors duration-250 cursor-default"
                    >
                      <LucideIcon name={step.iconName} className="w-5 h-5" />
                    </motion.div>
                  </div>

                  {/* Spacer for structure grid alignment */}
                  <div className="w-full lg:w-[45%] hidden lg:block" />
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
