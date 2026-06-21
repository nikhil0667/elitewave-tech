"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle, Sparkles, Tablet, Smartphone } from "lucide-react";
import { HERO_DATA } from "../data/hero";
import { InteractiveDashboard } from "./InteractiveDashboard";

interface HeroProps {
  onGetQuote: () => void;
  onViewPortfolio: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onGetQuote, onViewPortfolio }) => {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-white dark:bg-[#030712] transition-colors duration-300">
      {/* Decorative gradient background blobs */}
      <div className="absolute inset-0 bg-linear-to-b from-indigo-50/20 dark:from-indigo-950/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-[20%] left-[-10%] w-[35rem] h-[35rem] bg-indigo-100/30 dark:bg-indigo-950/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute right-[-10%] top-[40%] w-[28rem] h-[28rem] bg-purple-100/35 dark:bg-purple-950/20 rounded-full blur-3xl pointer-events-none" />

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#4F46E5 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Text column layout */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-6">
          
          {/* Animated decorative pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100/80 dark:border-indigo-900/50 rounded-full text-xs font-semibold text-[#4F46E5] dark:text-indigo-300 shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#4F46E5] dark:text-purple-450 animate-pulse" />
            <span>{HERO_DATA.badgeText}</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-display leading-[1.1] text-gray-900 dark:text-white tracking-tight"
          >
            {HERO_DATA.titlePart1}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4F46E5] via-[#6366F1] to-[#7C3AED]">
              {HERO_DATA.titleGradient}
            </span>
          </motion.h1>

          {/* Core Subtitle statement */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-slate-350 max-w-3xl leading-relaxed font-normal"
          >
            {HERO_DATA.subtitle}
          </motion.p>

          {/* Actions Button Row */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 pt-2 w-full sm:w-auto"
          >
            <button
              onClick={onGetQuote}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] hover:from-[#4338CA] hover:to-[#6D28D9] text-white font-bold text-base rounded-xl shadow-lg shadow-indigo-500/15 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 group transform active:scale-95"
            >
              {HERO_DATA.ctaPrimary}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              onClick={onViewPortfolio}
              className="w-full sm:w-auto px-8 py-4 border border-gray-200 dark:border-slate-800 hover:border-gray-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900/50 hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-700 dark:text-slate-200 font-bold text-base rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              {HERO_DATA.ctaSecondary}
            </button>
          </motion.div>

          {/* Trust Indicators Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 w-full max-w-3xl"
          >
            {HERO_DATA.trustIndicators.map((badge) => (
              <div key={badge.id} className="flex flex-col items-center p-3 bg-gray-50/50 dark:bg-slate-900/30 rounded-xl border border-gray-150/80 dark:border-slate-800/85 hover:border-indigo-150 dark:hover:border-slate-700/60 transition-all duration-250">
                <div className="w-7 h-7 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-[#4F46E5] dark:text-indigo-400 flex items-center justify-center mb-1.5 shadow-2xs">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-gray-800 dark:text-slate-200 leading-tight block">
                  {badge.text}
                </span>
                <span className="text-[10px] text-gray-450 dark:text-slate-450 mt-0.5 font-medium">
                  {badge.desc}
                </span>
              </div>
            ))}
          </motion.div>

        </div>

        {/* Laptop Interactive Mockup area */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.4 }}
          className="relative mt-16 max-w-5xl mx-auto"
        >
          <div className="relative z-20">
            <InteractiveDashboard />
          </div>

          {/* Dynamic Tablet badge on right */}
          <div className="absolute right-[-16px] bottom-[30%] z-30 hidden xl:flex items-center gap-3 p-4 bg-white/90 dark:bg-[#0B0F19]/95 backdrop-blur-md rounded-2xl shadow-xl border border-gray-200 dark:border-slate-800 animate-bounce [animation-duration:6s]">
            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-650 dark:text-purple-400 flex items-center justify-center border border-purple-100 dark:border-purple-900/30">
              <Tablet className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xs font-bold text-gray-800 dark:text-slate-200 leading-none">
                {HERO_DATA.floatingBadges[0].title}
              </span>
              <span className="text-[10px] text-gray-400 dark:text-slate-450 mt-1 block font-medium">
                {HERO_DATA.floatingBadges[0].desc}
              </span>
            </div>
          </div>

          {/* Dynamic Mobile badge on left */}
          <div className="absolute left-[-20px] bottom-[10%] z-30 hidden xl:flex items-center gap-3 p-4 bg-white/90 dark:bg-[#0B0F19]/95 backdrop-blur-md rounded-2xl shadow-xl border border-gray-200 dark:border-slate-800 animate-bounce [animation-duration:5s]">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-[#4F46E5] dark:text-indigo-400 flex items-center justify-center border border-indigo-100/40 dark:border-indigo-900/30">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-xs font-bold text-gray-800 dark:text-slate-200 leading-none">
                {HERO_DATA.floatingBadges[1].title}
              </span>
              <span className="text-[10px] text-gray-400 dark:text-slate-450 mt-1 block font-medium">
                {HERO_DATA.floatingBadges[1].desc}
              </span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
