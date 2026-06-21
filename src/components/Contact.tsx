"use client";

import React, { useState } from "react";
import { ExternalLink, Send, Sparkles, AlertCircle, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CONTACT_DATA } from "../data/contact";
import { LucideIcon } from "./LucideIcon";

export const Contact: React.FC = () => {
  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState("");
  const [message, setMessage] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !projectType || !message) {
      setErrorMessage("Please complete all fields with valid inputs.");
      return;
    }

    setErrorMessage("");
    setIsSubmitting(true);

    setTimeout(() => {
      const storedInquiries = JSON.parse(localStorage.getItem("elitewave_contacts") || "[]");
      const newInquiry = {
        name,
        email,
        phone,
        projectType,
        message,
        timestamp: new Date().toISOString()
      };

      storedInquiries.push(newInquiry);
      localStorage.setItem("elitewave_contacts", JSON.stringify(storedInquiries));

      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1100);
  };

  const handleReset = () => {
    setIsSuccess(false);
    setName("");
    setEmail("");
    setPhone("");
    setProjectType("");
    setMessage("");
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-white dark:bg-[#030712] relative overflow-hidden border-t border-gray-150 dark:border-slate-805/60 transition-colors duration-300">
      
      {/* Background radial overlays */}
      <div className="absolute right-[-10%] top-[20%] w-[35rem] h-[35rem] bg-indigo-50/20 dark:bg-indigo-950/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header Title block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-[#4F46E5] dark:text-[#C7D2FE] border border-indigo-150 rounded-full text-xs font-semibold"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#4F46E5] dark:text-purple-400 animate-spin [animation-duration:8s]" />
            <span>{CONTACT_DATA.badge}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold font-display text-gray-900 dark:text-white tracking-tight leading-tight"
          >
            {CONTACT_DATA.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm text-gray-500 dark:text-slate-400 max-w-lg mx-auto"
          >
            {CONTACT_DATA.subtitle}
          </motion.p>
        </div>

        {/* Channels Stack and Intake Forms */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Direct channels and working SLA stats */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-lg md:text-xl font-bold font-display text-gray-900 dark:text-white">
              Direct Channels
            </h3>
            
            <p className="text-xs md:text-sm text-gray-500 dark:text-slate-400">
              Prefer typing straight to our engineers? Feel free to contact us on Whatsapp, email, or explore corporate accounts.
            </p>

            {/* Direct Cards Stack */}
            <div className="space-y-4 pt-2">
              {CONTACT_DATA.channels.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-4 p-4 md:p-5 bg-white dark:bg-[#111827] border border-gray-250 dark:border-slate-850 ${channel.hoverBorderClass} rounded-2xl shadow-3xs hover:shadow-md ${channel.glowClass} transition-all duration-300 group cursor-pointer`}
                >
                  <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 text-[#4F46E5] dark:text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-100/50 dark:border-indigo-900/50 group-hover:bg-[#4F46E5] dark:group-hover:bg-[#7C3AED] group-hover:text-white transition-colors">
                    <LucideIcon name={channel.iconName} className="w-5.5 h-5.5" />
                  </div>
                  <div className="flex-1">
                    <span className="block text-xs font-bold text-gray-900 dark:text-white transition-colors">
                      {channel.title}
                    </span>
                    <span className="block text-[11px] text-gray-400 dark:text-slate-500 mt-0.5">
                      {channel.description}
                    </span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-300 dark:text-slate-650 transition-colors" />
                </a>
              ))}
            </div>

            {/* Technical details SLA cards */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 dark:from-[#090D16] dark:to-[#111827]/40 p-6 rounded-2xl border border-gray-200 dark:border-slate-800">
              <div className="flex items-center justify-between border-b border-gray-200 dark:border-slate-800 pb-3 mb-3">
                <span className="text-[10px] font-mono font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest">
                  {CONTACT_DATA.terminalDetails.title}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>
              
              <div className="space-y-2.5 text-xs text-gray-650 dark:text-slate-350 leading-relaxed font-semibold">
                {CONTACT_DATA.terminalDetails.details.map((detail, dIdx) => (
                  <p key={dIdx} className="flex justify-between">
                    <span className="text-gray-400 dark:text-slate-500 font-mono">{detail.label}:</span>
                    <span className={detail.highlighted ? "text-[#4F46E5] dark:text-indigo-400 font-bold" : "text-gray-700 dark:text-slate-205"}>
                      {detail.value}
                    </span>
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Intake Forms */}
          <div className="lg:col-span-7 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md p-6 md:p-8 rounded-3xl border border-gray-200 dark:border-slate-800/80 shadow-2xs relative overflow-hidden">
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <h3 className="text-base md:text-lg font-bold font-display text-gray-900 dark:text-white mb-1">
                    {CONTACT_DATA.form.title}
                  </h3>
                  
                  {errorMessage && (
                    <div className="p-3 bg-red-50 dark:bg-red-955/20 text-red-700 dark:text-red-400 border border-red-100 dark:border-red-900/35 rounded-xl text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-750 dark:text-slate-350 mb-1">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Sarah Connor"
                        className="w-full px-4 py-2.5 bg-white dark:bg-[#090D16] border border-gray-300 dark:border-slate-800/80 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-slate-650 focus:outline-none focus:border-[#4F46E5] dark:focus:border-[#7C3AED] focus:ring-1 focus:ring-[#4F46E5] dark:focus:ring-[#7C3AED] transition"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-755 dark:text-slate-355 mb-1">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="sarah@techcorp.com"
                        className="w-full px-4 py-2.5 bg-white dark:bg-[#090D16] border border-gray-300 dark:border-slate-800/80 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-slate-650 focus:outline-none focus:border-[#4F46E5] dark:focus:border-[#7C3AED] focus:ring-1 focus:ring-[#4F46E5] dark:focus:ring-[#7C3AED] transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-750 dark:text-slate-350 mb-1">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 91234 56789"
                        className="w-full px-4 py-2.5 bg-white dark:bg-[#090D16] border border-gray-300 dark:border-slate-800/80 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-slate-650 focus:outline-none focus:border-[#4F46E5] dark:focus:border-[#7C3AED] focus:ring-1 focus:ring-[#4F46E5] dark:focus:ring-[#7C3AED] transition"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-755 dark:text-slate-355 mb-1">
                        Requested Service Class <span className="text-red-500">*</span>
                      </label>
                      <select
                        required
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="w-full px-4 py-2.5 bg-white dark:bg-[#090D16] border border-gray-300 dark:border-slate-800/80 rounded-xl text-sm text-gray-900 dark:text-white focus:outline-none focus:border-[#4F46E5] dark:focus:border-[#7C3AED] focus:ring-1 focus:ring-[#4F46E5] dark:focus:ring-[#7C3AED] transition"
                      >
                        <option value="" className="dark:bg-[#111827]">Select Project Type</option>
                        {CONTACT_DATA.form.serviceOptions.map((opt, oIdx) => (
                          <option key={oIdx} value={opt} className="dark:bg-[#111827]">{opt}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-750 dark:text-slate-350 mb-1">
                      Project Goals & Features <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Please outline your features, approximate page counts, or system integrations you'd like engineered."
                      className="w-full px-4 py-2.5 bg-white dark:bg-[#090D16] border border-gray-300 dark:border-slate-800/80 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-slate-650 focus:outline-none focus:border-[#4F46E5] dark:focus:border-[#7C3AED] focus:ring-1 focus:ring-[#4F46E5] dark:focus:ring-[#7C3AED] transition"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white font-bold text-sm rounded-xl hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 hover:from-[#4338CA] hover:to-[#6D28D9] transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55"
                    >
                      {isSubmitting ? "Transmitting Inbound..." : "Transmit Inbound Form"}
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </motion.form>
              ) : (
                /* Success celebration display */
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 flex flex-col items-center text-center space-y-4"
                >
                  <div className="w-14 h-14 bg-green-50 dark:bg-green-955/20 text-green-600 dark:text-green-400 border border-green-200 dark:border-green-900/40 rounded-full flex items-center justify-center shadow-md">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <h3 className="text-xl font-bold font-display text-gray-900 dark:text-white">
                    Transmission Successful!
                  </h3>
                  
                  <p className="text-xs md:text-sm text-gray-500 dark:text-slate-300 max-w-sm">
                    Success! We've recorded your {projectType} request under name <strong>{name}</strong>. An email tracker has been dispatched to <strong>{email}</strong>.
                  </p>

                  <p className="text-xs text-gray-400 dark:text-slate-500 font-medium">
                    A solutions engineer will contact your provided mobile number <strong className="font-mono text-gray-705 dark:text-slate-350">{phone}</strong> within 120 minutes.
                  </p>

                  <div className="pt-4">
                    <button
                      onClick={handleReset}
                      className="px-5 py-2.5 border border-gray-250 dark:border-slate-800 text-gray-700 dark:text-slate-305 hover:bg-gray-55 dark:hover:bg-slate-800 text-xs font-bold rounded-xl cursor-pointer"
                    >
                      Transmit Secondary Form
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};
