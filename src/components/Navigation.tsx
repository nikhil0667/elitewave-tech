"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { BRAND_SHORT, BRAND_NAME, BRAND_SUB, NAV_LINKS } from "../data/navigation";

interface NavigationProps {
  onGetQuote: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ onGetQuote, isDark, onToggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor scroll to enable frosted glass styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 dark:bg-[#090D16]/80 backdrop-blur-md shadow-sm border-b border-gray-200/50 dark:border-slate-800/50 py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        
        {/* Brand Monogram + Text */}
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-white font-extrabold text-lg shadow-md group-hover:scale-105 transition-transform duration-200">
            {BRAND_SHORT}
          </div>
          <div>
            <span className="block text-base font-extrabold font-display text-gray-900 dark:text-white tracking-tight group-hover:text-[#4F46E5] dark:group-hover:text-[#7C3AED] transition-colors">
              {BRAND_NAME}
            </span>
            <span className="block text-[9px] text-[#4F46E5] dark:text-[#7C3AED] font-bold tracking-widest uppercase -mt-0.5 font-mono">
              {BRAND_SUB}
            </span>
          </div>
        </a>

        {/* Desktop Navigation Link Menu */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-gray-600 dark:text-slate-350 hover:text-[#4F46E5] dark:hover:text-[#7C3AED] relative py-1 transition-colors duration-200 group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={onToggleTheme}
            className="p-2.5 rounded-xl border border-gray-200 dark:border-slate-800 text-gray-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800/80 transition-all duration-200 cursor-pointer focus:outline-none"
            aria-label="Toggle Theme"
            title={isDark ? "Switch to Light Mode" : "Switch to Deep Night Mode"}
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400 animate-pulse" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700 hover:text-[#4F46E5]" />
            )}
          </button>
          
          <button
            onClick={onGetQuote}
            className="px-5 py-2.5 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white font-bold text-sm rounded-xl hover:shadow-lg hover:shadow-[#4F46E5]/15 hover:from-[#4338CA] hover:to-[#6D28D9] transition-all duration-200 cursor-pointer active:scale-95"
          >
            Get Free Quote
          </button>
        </div>

        {/* Mobile Hamburger Controls */}
        <div className="lg:hidden flex items-center gap-2.5">
          <button
            onClick={onToggleTheme}
            className="p-2 border border-gray-200 dark:border-slate-800 rounded-lg text-gray-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800 transition cursor-pointer"
            aria-label="Toggle Theme"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>
          
          <button
            onClick={onGetQuote}
            className="px-3.5 py-1.5 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white font-bold text-xs rounded-lg cursor-pointer transition active:scale-95 text-nowrap"
          >
            Get Quote
          </button>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1.5 border border-gray-200 dark:border-slate-800 rounded-lg text-gray-700 dark:text-slate-350 hover:bg-gray-50 dark:hover:bg-slate-800 focus:outline-none transition cursor-pointer"
            aria-label="Toggle mobile navigation menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white dark:bg-[#0B0F19] border-b border-gray-200 dark:border-slate-800 shadow-xl overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4 max-w-xl mx-auto">
              <div className="grid grid-cols-2 gap-3 pb-4 border-b border-gray-150 dark:border-slate-800/80">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="p-2.5 hover:bg-indigo-50/50 dark:hover:bg-slate-800/40 rounded-xl text-xs font-semibold text-gray-700 dark:text-slate-300 hover:text-[#4F46E5] dark:hover:text-[#7C3AED] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="flex flex-col gap-3 py-2">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onGetQuote();
                  }}
                  className="w-full py-3 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white font-bold text-center text-sm rounded-xl hover:shadow-lg hover:from-[#4338CA] hover:to-[#6D28D9] transition"
                >
                  Request Customized Estimate
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
