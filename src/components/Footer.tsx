"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { FOOTER_DATA } from "../data/footer";
import { LucideIcon } from "./LucideIcon";

export const Footer: React.FC = () => {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-gray-900 dark:bg-[#030712] text-gray-400 pt-16 pb-8 border-t border-gray-800 dark:border-slate-800/65 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Upper Accent Grid: Footer CTA */}
        <div className="flex flex-col md:flex-row items-center justify-between pb-12 border-b border-gray-800 dark:border-slate-800/80 gap-6">
          <div className="text-center md:text-left max-w-lg">
            <h3 className="text-xl md:text-2xl font-bold font-display text-white mb-2 leading-tight">
              {FOOTER_DATA.cta.title}
            </h3>
            <p className="text-xs md:text-sm text-gray-500 font-medium">
              {FOOTER_DATA.cta.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={FOOTER_DATA.cta.btnHref}
              className="px-6 py-3.5 bg-gradient-to-r from-blue-650 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold text-sm rounded-xl hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-200 cursor-pointer"
            >
              {FOOTER_DATA.cta.btnText}
            </a>
          </div>
        </div>

        {/* Mid Grid columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 py-12 border-b border-gray-800 dark:border-slate-800/80">
          
          {/* Col 1: Brand details */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-extrabold text-base">
                {FOOTER_DATA.brand.logoText}
              </div>
              <div>
                <span className="block text-sm font-black font-display text-white tracking-widest leading-none">
                  {FOOTER_DATA.brand.title}
                </span>
                <span className="block text-[8px] text-[#06B6D4] font-bold tracking-widest uppercase mt-0.5 font-mono">
                  {FOOTER_DATA.brand.subtitle}
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-550 max-w-sm leading-relaxed pt-2">
              {FOOTER_DATA.brand.description}
            </p>

            <div className="flex items-center gap-4.5 pt-4">
              {FOOTER_DATA.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-8 h-8 rounded-lg bg-gray-800 dark:bg-slate-800 text-gray-405 dark:text-slate-300 ${social.hoverBgClass} flex items-center justify-center transition-colors shadow-2xs group cursor-pointer`}
                  aria-label={`${social.name} profile`}
                >
                  <LucideIcon name={social.iconName} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase text-white font-mono tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-gray-400 dark:text-slate-400">
              {FOOTER_DATA.quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-white transition-colors block">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services details */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase text-white font-mono tracking-wider">
              Services Portfolio
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-gray-400 dark:text-slate-400">
              {FOOTER_DATA.servicesLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-white transition-colors block">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Lower row copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-[11px] text-gray-500 font-semibold gap-4">
          <p>{FOOTER_DATA.bottom.copyright}</p>
          
          <button
            onClick={handleScrollTop}
            className="flex items-center gap-1 text-gray-400 dark:text-slate-300 hover:text-white transition-all cursor-pointer bg-gray-800 dark:bg-slate-900 hover:bg-gray-700 dark:hover:bg-slate-800 py-1.5 px-3 rounded-lg border border-gray-700 dark:border-slate-800"
          >
            {FOOTER_DATA.bottom.scrollTopText}
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
