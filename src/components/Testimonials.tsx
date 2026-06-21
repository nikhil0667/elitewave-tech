"use client";

import React from "react";
import { motion } from "motion/react";
import { Sparkles, Star, Quote } from "lucide-react";
import { TESTIMONIALS, TESTIMONIALS_SECTION } from "../data/testimonials";

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-[#090D16]/5 dark:bg-[#090D16]/40 relative overflow-hidden border-t border-b border-gray-250 dark:border-slate-800/80 transition-colors duration-300">
      
      {/* Background visual effects */}
      <div className="absolute top-[20%] left-[-10%] w-[30rem] h-[30rem] bg-indigo-50/15 dark:bg-indigo-950/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[30rem] h-[30rem] bg-purple-50/15 dark:bg-purple-950/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-[#4F46E5] dark:text-[#C7D2FE] border border-indigo-150 dark:border-indigo-900/50 rounded-full text-xs font-semibold"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#4F46E5] dark:text-purple-400" />
            <span>{TESTIMONIALS_SECTION.badge}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold font-display text-gray-900 dark:text-white tracking-tight leading-tight"
          >
            {TESTIMONIALS_SECTION.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm text-gray-500 dark:text-slate-400"
          >
            {TESTIMONIALS_SECTION.subtitle}
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-white/70 dark:bg-[#111827]/70 backdrop-blur-md p-6 md:p-8 rounded-3xl border border-gray-200 dark:border-slate-805/80 shadow-2xs hover:shadow-lg hover:border-indigo-150 dark:hover:border-slate-700/80 transition-all duration-300 flex flex-col justify-between group relative"
            >
              {/* Giant quote mark back drop */}
              <Quote className="absolute right-6 top-6 w-12 h-12 text-indigo-50 dark:text-indigo-950/20 opacity-40 group-hover:scale-110 transition-transform duration-300 pointer-events-none" />

              <div className="space-y-4 relative z-10">
                {/* Stars index */}
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, starIdx) => (
                    <Star key={starIdx} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-xs md:text-sm text-gray-500 dark:text-slate-350 leading-relaxed font-normal italic">
                  "{t.text}"
                </p>
              </div>

              {/* Client Profile details */}
              <div className="flex items-center gap-3.5 pt-6 mt-6 border-t border-gray-150 dark:border-slate-800/85">
                <img
                  src={t.avatarUrl}
                  alt={t.clientName}
                  className="w-10 h-10 rounded-full border border-gray-200 dark:border-slate-700 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-xs font-bold text-gray-900 dark:text-white leading-tight">
                    {t.clientName}
                  </h4>
                  <p className="text-[10px] text-gray-400 dark:text-slate-500 mt-0.5 font-medium">
                    {t.role} • <span className="text-[#4F46E5] dark:text-indigo-400">{t.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
