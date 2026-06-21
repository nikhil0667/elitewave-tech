"use client";

import React from "react";
import { motion } from "motion/react";
import { Sparkles, CheckCircle2 } from "lucide-react";
import { ABOUT_DATA } from "../data/about";
import { LucideIcon } from "./LucideIcon";

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-white dark:bg-[#030712] relative overflow-hidden transition-colors duration-300">
      
      {/* Background graphics */}
      <div className="absolute top-[20%] left-[-15%] w-[30rem] h-[30rem] bg-indigo-50/15 dark:bg-indigo-950/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Title block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-[#4F46E5] dark:text-[#C7D2FE] border border-indigo-150 dark:border-indigo-900/50 rounded-full text-xs font-semibold"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#4F46E5] dark:text-purple-400" />
            <span>{ABOUT_DATA.badge}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold font-display text-gray-900 dark:text-white tracking-tight leading-tight"
          >
            {ABOUT_DATA.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm text-gray-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            {ABOUT_DATA.subtitle}
          </motion.p>
        </div>

        {/* Triple grid layout of Who We Are, Mission, Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {ABOUT_DATA.valueCards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-white/70 dark:bg-[#111827]/70 backdrop-blur-md p-6 md:p-8 rounded-3xl border border-gray-200 dark:border-slate-800/85 shadow-2xs hover:shadow-lg hover:border-indigo-150 dark:hover:border-slate-700 transition-all duration-350 flex flex-col group"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-slate-850 text-[#4F46E5] dark:text-indigo-400 flex items-center justify-center mb-5 border border-indigo-100 dark:border-slate-700 group-hover:scale-110 transition-transform duration-300 shadow-2xs">
                <LucideIcon name={card.iconName} className="w-5.5 h-5.5" />
              </div>
              
              <h3 className="text-base md:text-lg font-bold text-gray-900 dark:text-white mb-3 font-display tracking-tight group-hover:text-[#4F46E5] dark:group-hover:text-indigo-455 transition-colors">
                {card.title}
              </h3>
              
              <p className="text-xs md:text-sm text-gray-550 dark:text-slate-405 leading-relaxed font-normal">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack Matrix Board */}
        <div className="bg-gray-50 dark:bg-[#090D16]/50 rounded-3xl border border-gray-205 dark:border-slate-800 p-6 md:p-8 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-44 h-44 bg-indigo-100/10 dark:bg-indigo-950/10 rounded-full blur-2xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left text column */}
            <motion.div 
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-4 space-y-3"
            >
              <span className="text-[10px] uppercase font-bold text-[#4F46E5] dark:text-indigo-400 tracking-wider font-mono">
                {ABOUT_DATA.techSection.badge}
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white font-display tracking-tight leading-snug">
                {ABOUT_DATA.techSection.title}
              </h3>
              <p className="text-xs md:text-sm text-gray-500 dark:text-slate-400 leading-relaxed font-normal">
                {ABOUT_DATA.techSection.description}
              </p>
              
              <div className="pt-2 flex items-center gap-2 text-xs font-bold text-gray-700 dark:text-slate-350">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>{ABOUT_DATA.techSection.checkText}</span>
              </div>
            </motion.div>

            {/* Right badges stack grid */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ABOUT_DATA.techStacks.map((col) => (
                <div key={col.group} className="bg-white/70 dark:bg-[#111827]/70 backdrop-blur-md p-4 rounded-2xl border border-gray-200 dark:border-slate-800/80 shadow-2xs hover:border-indigo-150 dark:hover:border-slate-700/80 transition-all duration-300">
                  <span className="block text-[10px] font-mono font-bold text-gray-400 dark:text-slate-500 uppercase mb-2">
                    {col.group}
                  </span>
                  
                  <div className="flex flex-wrap gap-1.5">
                    {col.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-800 dark:text-slate-300 text-xs font-semibold rounded-md hover:bg-indigo-50/50 dark:hover:bg-slate-800 hover:border-indigo-200 dark:hover:border-slate-700 hover:text-[#4F46E5] dark:hover:text-[#C7D2FE] transition-all duration-200 cursor-default"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
