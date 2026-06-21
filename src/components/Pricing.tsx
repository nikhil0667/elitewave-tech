"use client";

import React from "react";
import { motion } from "motion/react";
import { Sparkles, Check, HelpCircle } from "lucide-react";
import { PRICING_PLANS, PRICING_SECTION } from "../data/pricing";

interface PricingProps {
  onSelectPlan: (serviceId: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onSelectPlan }) => {
  return (
    <section id="pricing" className="py-20 md:py-28 bg-white dark:bg-[#030712] relative overflow-hidden transition-colors duration-300">
      
      {/* Background graphics */}
      <div className="absolute top-[30%] right-[-15%] w-[35rem] h-[35rem] bg-indigo-50/15 dark:bg-indigo-950/10 rounded-full blur-3xl pointer-events-none" />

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
            <span>{PRICING_SECTION.badge}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold font-display text-gray-900 dark:text-white tracking-tight leading-tight"
          >
            {PRICING_SECTION.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm text-gray-500 dark:text-slate-400"
          >
            {PRICING_SECTION.subtitle}
          </motion.p>
        </div>

        {/* Pricing Cards Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {PRICING_PLANS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className={`rounded-3xl border flex flex-col justify-between p-6 md:p-8 transition-all duration-300 relative overflow-hidden backdrop-blur-md ${
                plan.isPopular
                  ? "bg-white dark:bg-[#111827] border-[#4F46E5] dark:border-[#7C3AED] shadow-md shadow-indigo-500/5 scale-100 lg:scale-[1.03] z-10"
                  : "bg-white/70 dark:bg-[#111827]/70 border-gray-200 dark:border-slate-800 shadow-2xs hover:border-gray-300 dark:hover:border-slate-700"
              }`}
            >
              {/* Popular badge */}
              {plan.isPopular && (
                <div className="absolute top-0 right-0 bg-gradient-to-l from-[#4F46E5] to-[#7C3AED] text-white text-[9px] font-black tracking-widest uppercase py-1 px-4 rounded-bl-xl shadow-xs">
                  MOST POPULAR
                </div>
              )}

              <div>
                {/* Package headers */}
                <div className="space-y-2 mb-6">
                  <h3 className="text-lg font-bold font-display text-gray-900 dark:text-white">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-gray-550 dark:text-slate-405 leading-relaxed font-normal">
                    {plan.description}
                  </p>
                </div>

                {/* Pricing tags */}
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white font-display tracking-tight">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-xs font-semibold text-gray-400 dark:text-slate-500">
                      / {plan.period}
                    </span>
                  )}
                </div>

                {/* Features checklists */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-xs text-gray-650 dark:text-slate-350 font-medium">
                      <div className="w-4 h-4 rounded-full bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-450 border border-emerald-100 dark:border-emerald-900/30 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action pricing CTAs */}
              <button
                onClick={() => onSelectPlan(plan.id === "custom" ? "custom-software" : "web-corp")}
                className={`w-full py-3.5 text-center font-bold text-xs rounded-xl shadow-xs transition-all duration-200 cursor-pointer active:scale-98 ${
                  plan.isPopular
                    ? "bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] hover:from-[#4338CA] hover:to-[#6D28D9] text-white hover:shadow-md hover:shadow-indigo-500/10"
                    : "bg-gray-55 dark:bg-slate-800 text-gray-700 dark:text-slate-205 border border-gray-200 dark:border-slate-700 hover:bg-gradient-to-r hover:from-[#4F46E5] hover:to-[#7C3AED] hover:text-white dark:hover:text-white hover:border-transparent hover:shadow-md"
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
