"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Check, Calculator, Sparkles, Send, CheckCircle2 } from "lucide-react";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
}

interface QuoteOption {
  id: string;
  label: string;
  basePrice: number;
  category: string;
}

const QUOTE_OPTIONS: QuoteOption[] = [
  { id: "web-corp", label: "Business Website (Static / SEO Ready)", basePrice: 19999, category: "Web" },
  { id: "ecom", label: "E-Commerce Integration & Catalog", basePrice: 29999, category: "Web" },
  { id: "flutter-ios", label: "Flutter Mobile Application (iOS/Android)", basePrice: 42000, category: "Mobile" },
  { id: "erp-custom", label: "ERP Custom Inventory System", basePrice: 48000, category: "Software" },
  { id: "api-rest", label: "Secure REST APIs & Cloud Backends", basePrice: 24000, category: "Software" },
  { id: "qr-att", label: "QR Code Attendance Scanning Suite", basePrice: 15500, category: "Software" },
];

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose, initialServiceId }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>(
    initialServiceId ? [initialServiceId] : ["web-corp"]
  );
  
  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Toggle option selection
  const handleToggleOption = (id: string) => {
    if (selectedIds.includes(id)) {
      if (selectedIds.length > 1) {
        setSelectedIds(selectedIds.filter((item) => item !== id));
      }
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  // Calculate dynamic estimated total
  const estimatedTotal = selectedIds.reduce((sum, id) => {
    const opt = QUOTE_OPTIONS.find((o) => o.id === id);
    return sum + (opt ? opt.basePrice : 0);
  }, 0);

  // Form submission handling
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;

    setIsSubmitting(true);
    
    // Simulate API pipeline
    setTimeout(() => {
      const savedInquiries = JSON.parse(localStorage.getItem("elitewave_quotes") || "[]");
      const chosenServices = selectedIds.map(id => QUOTE_OPTIONS.find(o => o.id === id)?.label);
      
      const newInquiry = {
        name,
        email,
        phone,
        message,
        chosenServices,
        estimatedTotal,
        date: new Date().toISOString()
      };

      savedInquiries.push(newInquiry);
      localStorage.setItem("elitewave_quotes", JSON.stringify(savedInquiries));
      
      setIsSubmitting(false);
      setIsSubmitSuccess(true);
    }, 1200);
  };

  const handleReset = () => {
    setIsSubmitSuccess(false);
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setSelectedIds(["web-corp"]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          
          {/* Backdrop screen filter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm"
          />

          {/* Modal layout */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.25 }}
            className="relative bg-white dark:bg-[#111827] w-full max-w-2xl rounded-2xl shadow-2xl border border-gray-150 dark:border-slate-800/80 overflow-hidden z-10 flex flex-col max-h-[90vh]"
          >
            {/* Header branding band */}
            <div className="bg-gradient-to-r from-blue-600 to-cyan-500 py-5 px-6 relative text-white">
              <button
                onClick={onClose}
                className="absolute right-4 top-4 p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                aria-label="Close quote modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-1">
                <Calculator className="w-5 h-5 text-cyan-300" />
                <span className="text-xs font-bold tracking-widest uppercase text-cyan-200">Quote Engine</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold font-display">
                Estimate Your Customized Solution
              </h3>
              <p className="text-xs text-blue-100 mt-1">
                Configure your agency service stack in real time and request a matching custom proposal.
              </p>
            </div>

            {/* Modal Body scroll area */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              {!isSubmitSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Step 1: Select components */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-slate-400 mb-3">
                      1. Check the components you require
                    </label>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {QUOTE_OPTIONS.map((opt) => {
                        const isChecked = selectedIds.includes(opt.id);
                        return (
                          <div
                            key={opt.id}
                            onClick={() => handleToggleOption(opt.id)}
                            className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all duration-200 select-none flex items-start gap-3 ${
                              isChecked
                                ? "bg-blue-50/50 dark:bg-blue-950/20 border-blue-600 dark:border-cyan-500 shadow-sm"
                                : "bg-white dark:bg-[#090D16] border-gray-200 dark:border-slate-800 hover:border-gray-300 dark:hover:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-900/30"
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded flex items-center justify-center border mt-0.5 transition-colors ${
                                isChecked
                                  ? "bg-blue-600 dark:bg-cyan-500 border-blue-600 dark:border-cyan-500 text-white"
                                  : "bg-white dark:bg-slate-900 border-gray-300 dark:border-slate-800 text-transparent"
                              }`}
                            >
                              {isChecked && <Check className="w-3.5 h-3.5" />}
                            </div>

                            <div className="flex-1">
                              <span className="block text-xs font-mono text-gray-400 dark:text-slate-500 uppercase tracking-tight">
                                {opt.category} Setup
                              </span>
                              <span className="block text-xs font-bold text-gray-800 dark:text-white leading-tight mt-0.5">
                                {opt.label}
                              </span>
                              <span className="block text-xs font-extrabold text-blue-600 dark:text-cyan-400 font-mono mt-1">
                                From ₹{opt.basePrice.toLocaleString("en-IN")}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Calculator Display block */}
                  <div className="p-4 bg-gray-50 dark:bg-[#090D16] border border-gray-250 dark:border-slate-800 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 bg-blue-100 dark:bg-blue-950/50 rounded-lg text-blue-700 dark:text-cyan-400 font-bold">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="block text-xs text-gray-500 dark:text-slate-400 font-medium">Estimated Build Target</span>
                        <span className="block text-[10px] text-gray-400 dark:text-slate-550 italic leading-none">Standard regional development standards applied.</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="block text-xs text-gray-400 dark:text-slate-500 font-bold uppercase tracking-wider">Dynamic Total Estimate</span>
                      <span className="text-xl md:text-2xl font-extrabold font-mono text-gray-900 dark:text-white">
                        ₹{estimatedTotal.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  {/* Step 2: Contact Info */}
                  <div className="space-y-4">
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-slate-400">
                      2. Provide your contact details
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 dark:text-slate-300 mb-1">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Parth Patel"
                          className="w-full px-3.5 py-2.5 bg-white dark:bg-[#090D16] border border-gray-300 dark:border-slate-800 rounded-lg text-sm text-gray-805 dark:text-white placeholder-gray-450 dark:placeholder-slate-600 focus:outline-none focus:border-blue-600 dark:focus:border-cyan-450 focus:ring-1 focus:ring-blue-600 dark:focus:ring-cyan-450 transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-700 dark:text-slate-300 mb-1">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="client@vedenterprise.com"
                          className="w-full px-3.5 py-2.5 bg-white dark:bg-[#090D16] border border-gray-300 dark:border-slate-800 rounded-lg text-sm text-gray-805 dark:text-white placeholder-gray-455 dark:placeholder-slate-600 focus:outline-none focus:border-blue-600 dark:focus:border-cyan-450 focus:ring-1 focus:ring-blue-600 dark:focus:ring-cyan-455 transition"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 dark:text-slate-300 mb-1">
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full px-3.5 py-2.5 bg-white dark:bg-[#090D16] border border-gray-300 dark:border-slate-800 rounded-lg text-sm text-gray-805 dark:text-white placeholder-gray-455 dark:placeholder-slate-600 focus:outline-none focus:border-blue-600 dark:focus:border-cyan-450 focus:ring-1 focus:ring-blue-600 dark:focus:ring-cyan-450 transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-700 dark:text-slate-300 mb-1">
                          Timeline Expectation
                        </label>
                        <select
                          className="w-full px-3.5 py-2.5 bg-white dark:bg-[#090D16] border border-gray-300 dark:border-slate-800 rounded-lg text-sm text-gray-805 dark:text-white focus:outline-none focus:border-blue-600 dark:focus:border-cyan-455 focus:ring-1 focus:ring-blue-600 dark:focus:ring-cyan-455 transition"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                        >
                          <option value="" className="dark:bg-[#111827]">Select Timeline</option>
                          <option value="Urgent (Less than 2 weeks)" className="dark:bg-[#111827]">Urgent (Less than 2 weeks)</option>
                          <option value="Standard (1 Month)" className="dark:bg-[#111827]">Standard (1 Month)</option>
                          <option value="Flexible (2+ Months)" className="dark:bg-[#111827]">Flexible (2+ Months)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Submission Action buttons */}
                  <div className="pt-4 border-t border-gray-200 dark:border-slate-800/80 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-5 py-2.5 border border-gray-250 dark:border-slate-800 text-gray-700 dark:text-slate-300 text-sm font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 transition cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-bold rounded-xl hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 hover:from-blue-700 hover:to-cyan-600 transition flex items-center gap-1.5 cursor-pointer disabled:opacity-55"
                    >
                      {isSubmitting ? "Generating..." : "Submit Quote Request"}
                      <Send className="w-4 h-4" />
                    </button>
                  </div>

                </form>
              ) : (
                /* Success celebration display */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 px-4 flex flex-col items-center justify-center text-center space-y-4"
                >
                  <div className="w-16 h-16 bg-green-50 dark:bg-green-955/20 text-green-600 dark:text-green-400 border border-green-200 dark:border-green-900/40 rounded-full flex items-center justify-center shadow-md">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold font-display text-gray-900 dark:text-white">
                    Quote Request Submitted!
                  </h3>
                  <p className="text-sm text-gray-505 dark:text-slate-300 max-w-sm font-normal">
                    Success! We have recorded your parameters under total estimation: <strong className="font-mono text-gray-905 dark:text-white text-base block mt-1">₹{estimatedTotal.toLocaleString("en-IN")}</strong>
                  </p>
                  <p className="text-xs text-gray-400 dark:text-slate-500">
                    Our lead engineer will reach out to you within 2 business hours.
                  </p>

                  <div className="pt-6 flex gap-3">
                    <button
                      onClick={handleReset}
                      className="px-4 py-2 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-800 dark:text-slate-200 text-xs font-semibold rounded-lg transition cursor-pointer"
                    >
                      Create Another Request
                    </button>
                    <button
                      onClick={onClose}
                      className="px-5 py-2 bg-blue-600 dark:bg-cyan-500 text-white text-xs font-bold rounded-lg hover:bg-blue-700 dark:hover:bg-cyan-600 transition cursor-pointer"
                    >
                      Close Window
                    </button>
                  </div>
                </motion.div>
              )}
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
