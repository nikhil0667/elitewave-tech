"use client";

import React, { useState, useEffect } from "react";
import { Navigation } from "../components/Navigation";
import { Hero } from "../components/Hero";
import { Services } from "../components/Services";
import { WhyChooseUs } from "../components/WhyChooseUs";
import { Portfolio } from "../components/Portfolio";
import { Process } from "../components/Process";
import { Testimonials } from "../components/Testimonials";
import { Pricing } from "../components/Pricing";
import { About } from "../components/About";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";
import { QuoteModal } from "../components/QuoteModal";

export default function Home() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string>("web-corp");
  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isDarkClass = document.documentElement.classList.contains("dark");
      setIsDark(isDarkClass);
    }
  }, []);

  const handleToggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    const root = document.documentElement;
    if (nextDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const handleOpenQuote = (serviceId: string = "web-corp") => {
    setSelectedServiceId(serviceId);
    setIsQuoteOpen(true);
  };

  const handleViewPortfolio = () => {
    const portfolioEl = document.getElementById("portfolio");
    if (portfolioEl) {
      portfolioEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#030712] text-gray-800 dark:text-gray-100 font-sans selection:bg-indigo-100 dark:selection:bg-indigo-950/50 dark:selection:text-indigo-200 transition-colors duration-300 border-none">
      
      {/* Sticky Navigation Bar */}
      <Navigation 
        onGetQuote={() => handleOpenQuote("web-corp")} 
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Structural Page Sections */}
      <main>
        {/* Hero Section with Interactive Mockups */}
        <Hero 
          onGetQuote={() => handleOpenQuote("web-corp")} 
          onViewPortfolio={handleViewPortfolio} 
        />

        {/* Services Section */}
        <Services onLearnMore={(serviceId) => handleOpenQuote(serviceId)} />

        {/* Why Choose EliteWave Tech */}
        <WhyChooseUs />

        {/* Portfolio Section */}
        <Portfolio />

        {/* Development Process Timeline */}
        <Process />

        {/* Testimonials Section */}
        <Testimonials />

        {/* Pricing Section */}
        <Pricing onSelectPlan={(serviceId) => handleOpenQuote(serviceId)} />

        {/* About Section */}
        <About />

        {/* Contact Us Section with lead forms */}
        <Contact />
      </main>

      {/* Footer Branding Area */}
      <Footer />

      {/* Interactive Quotation Estimator Modal Popup */}
      <QuoteModal 
        isOpen={isQuoteOpen} 
        onClose={() => setIsQuoteOpen(false)} 
        initialServiceId={selectedServiceId} 
      />
    </div>
  );
}
