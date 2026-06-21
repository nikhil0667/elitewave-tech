"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PORTFOLIO, PORTFOLIO_SECTION, PORTFOLIO_CATEGORIES } from "../data/portfolio";
import { Project } from "../types";
import { X, CheckCircle, Info, Sparkles } from "lucide-react";

export const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = PORTFOLIO.filter((proj) => {
    if (activeCategory === "All") return true;
    return proj.category === activeCategory;
  });

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-gray-50 dark:bg-[#090D16]/60 border-t border-b border-gray-250 dark:border-slate-800/80 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-[#4F46E5] dark:text-[#C7D2FE] border border-indigo-150 dark:border-indigo-900/50 rounded-full text-xs font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#4F46E5] dark:text-purple-400" />
              <span>{PORTFOLIO_SECTION.badge}</span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-extrabold font-display text-gray-900 dark:text-white tracking-tight leading-tight"
            >
              {PORTFOLIO_SECTION.title}
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-sm text-gray-500 dark:text-slate-400"
            >
              {PORTFOLIO_SECTION.subtitle}
            </motion.p>
          </div>

          {/* Filtering Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap items-center gap-1.5 p-1 bg-white dark:bg-[#111827] border border-gray-200 dark:border-slate-800 rounded-xl shadow-2xs"
          >
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? "bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white shadow-xs"
                    : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-slate-800"
                }`}
              >
                {cat === "All" ? "All Projects" : cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Portfolio Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p, idx) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="bg-white/80 dark:bg-[#111827]/80 backdrop-blur-md rounded-3xl border border-gray-200 dark:border-slate-800 overflow-hidden shadow-2xs hover:shadow-lg hover:border-indigo-150 dark:hover:border-slate-700 hover:shadow-indigo-500/5 transition-all duration-300 flex flex-col group"
              >
                {/* Project Image frame */}
                <div className="relative aspect-16/10 overflow-hidden bg-gray-100 dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800">
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category Pill Tag Overlay */}
                  <span className="absolute top-4 left-4 px-3 py-1 bg-white/95 dark:bg-[#111827]/95 backdrop-blur-xs border border-gray-200 dark:border-slate-800/80 text-gray-800 dark:text-slate-200 text-[10px] font-bold tracking-tight rounded-md shadow-sm uppercase font-mono">
                    {p.category}
                  </span>
                </div>

                {/* Text Info */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div>
                    <h3 className="text-xl font-bold font-display text-gray-900 dark:text-white mb-2 group-hover:text-[#4F46E5] dark:group-hover:text-indigo-400 transition-colors">
                      {p.title}
                    </h3>

                    <p className="text-xs md:text-sm text-gray-500 dark:text-slate-400 leading-relaxed mb-4">
                      {p.description}
                    </p>

                    {/* Technology badge tags row */}
                    <div className="flex flex-wrap gap-1.5">
                      {p.tech.map((techItem) => (
                        <span
                          key={techItem}
                          className="px-2.5 py-1 bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30 text-[#4F46E5] dark:text-[#C7D2FE] font-medium text-[10px] font-mono rounded-md"
                        >
                          {techItem}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* View Details triggers */}
                  <div className="pt-4 border-t border-gray-200 dark:border-slate-800/80 flex items-center justify-between">
                    <span className="text-[10px] text-gray-400 dark:text-slate-500 font-bold font-mono tracking-wider">
                      ELITEWAVE PROVEN CASE
                    </span>
                    
                    <button
                      onClick={() => setSelectedProject(p)}
                      className="px-4 py-2 bg-gray-50 dark:bg-slate-800 text-gray-700 dark:text-slate-300 font-bold text-xs rounded-xl border border-gray-200 dark:border-slate-700 hover:bg-gradient-to-r hover:from-[#4F46E5] hover:to-[#7C3AED] hover:text-white dark:hover:text-white hover:border-transparent transition-all duration-300 flex items-center gap-1 cursor-pointer"
                    >
                      View Details
                      <Info className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Case studies Modal Details */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            
            {/* Overlay backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-gray-900/60 dark:bg-[#030712]/75 backdrop-blur-xs"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative bg-white dark:bg-[#111827] w-full max-w-2xl rounded-3xl border border-gray-200 dark:border-slate-800 shadow-2xl z-20 overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Close Button top corner */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute right-4 top-4 p-1.5 bg-black/60 hover:bg-black/80 text-white rounded-full transition-colors z-25 cursor-pointer"
                aria-label="Close project modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Banner Image */}
              <div className="w-full aspect-21/9 overflow-hidden bg-gray-900 relative">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover opacity-85"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Label */}
                <span className="absolute bottom-4 left-4 px-3 py-1 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white text-[9px] font-extrabold rounded-md shadow-md uppercase font-mono">
                  {selectedProject.category} Success
                </span>
              </div>

              {/* Text content details area */}
              <div className="p-6 md:p-8 space-y-5 overflow-y-auto flex-1">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold font-display text-gray-900 dark:text-white leading-tight">
                    {selectedProject.title} — Case Spec Study
                  </h3>
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {selectedProject.tech.map((t) => (
                      <span key={t} className="px-2.5 py-1 bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-650 dark:text-slate-350 font-mono text-[9px] rounded font-semibold">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 pt-3 border-t border-gray-200 dark:border-slate-800 text-xs md:text-sm text-gray-600 dark:text-slate-400 leading-relaxed font-normal">
                  <div>
                    <h4 className="text-[10px] font-bold uppercase text-gray-400 dark:text-slate-500 tracking-wider mb-1">
                      Strategic Objective
                    </h4>
                    <p>{selectedProject.description}</p>
                  </div>

                  <div>
                    <h4 className="text-[10px] font-bold uppercase text-gray-400 dark:text-slate-500 tracking-wider mb-1">
                      Engineered Execution
                    </h4>
                    <p>{selectedProject.longDescription}</p>
                  </div>

                  {/* Deliverables tags */}
                  <div>
                    <h4 className="text-[10px] font-bold uppercase text-gray-400 dark:text-slate-500 tracking-wider mb-1">
                      Key Architectural Benchmarks
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                      <div className="flex items-center gap-2 text-xs text-gray-750 dark:text-slate-350 bg-gray-50 dark:bg-slate-900/40 border border-gray-200 dark:border-slate-800/80 p-2 rounded-lg font-semibold">
                        <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                        <span>Responsive Performance Grading (98+)</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-750 dark:text-slate-350 bg-gray-50 dark:bg-slate-900/40 border border-gray-200 dark:border-slate-800/80 p-2 rounded-lg font-semibold">
                        <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                        <span>State Management & Clean Cache Nodes</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-750 dark:text-slate-350 bg-gray-50 dark:bg-slate-900/40 border border-gray-200 dark:border-slate-800/80 p-2 rounded-lg font-semibold">
                        <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                        <span>JWT Authentication Gateways Setup</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-750 dark:text-slate-350 bg-gray-50 dark:bg-slate-900/40 border border-gray-200 dark:border-slate-800/80 p-2 rounded-lg font-semibold">
                        <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                        <span>Complete Database Index Optimization</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer actions */}
              <div className="bg-gray-50 dark:bg-[#090D16] border-t border-gray-200 dark:border-slate-800/80 px-6 py-4 flex items-center justify-between">
                <span className="text-[10px] font-mono text-gray-450 dark:text-slate-500">EliteWave Tech Solution Delivery</span>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2 bg-gray-950 dark:bg-slate-800 hover:bg-gray-900 dark:hover:bg-slate-700 text-white font-bold text-xs rounded-xl hover:shadow-md transition cursor-pointer"
                >
                  Close Case Study
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};
