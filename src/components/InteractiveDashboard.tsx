"use client";

import React, { useState, useEffect } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { motion, AnimatePresence } from "motion/react";
import { 
  TrendingUp, 
  Users, 
  QrCode, 
  CheckCircle, 
  ShoppingBag, 
  Briefcase, 
  Server, 
  Clock, 
  Zap, 
  RefreshCw,
  Plus
} from "lucide-react";

// Mock data generator for analytics
const generateAnalyticsData = (boostMultiplier = 1) => [
  { name: "Mon", Visitors: Math.round(1200 * boostMultiplier), Conversions: Math.round(180 * boostMultiplier) },
  { name: "Tue", Visitors: Math.round(1600 * boostMultiplier), Conversions: Math.round(240 * boostMultiplier) },
  { name: "Wed", Visitors: Math.round(1400 * boostMultiplier), Conversions: Math.round(210 * boostMultiplier) },
  { name: "Thu", Visitors: Math.round(2200 * boostMultiplier), Conversions: Math.round(390 * boostMultiplier) },
  { name: "Fri", Visitors: Math.round(2800 * boostMultiplier), Conversions: Math.round(480 * boostMultiplier) },
  { name: "Sat", Visitors: Math.round(2000 * boostMultiplier), Conversions: Math.round(340 * boostMultiplier) },
  { name: "Sun", Visitors: Math.round(2500 * boostMultiplier), Conversions: Math.round(410 * boostMultiplier) },
];

interface Participant {
  name: string;
  avatar: string;
  time: string;
  status: "Verified" | "Late" | "Out";
  location: string;
}

const INITIAL_SCANS: Participant[] = [
  { name: "Sarah Connor", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&h=80&q=80", time: "09:00:22 AM", status: "Verified", location: "Mumbai HQ" },
  { name: "Devendra Patil", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80", time: "08:58:14 AM", status: "Verified", location: "Pune Office" },
  { name: "Ananya Iyer", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=80&h=80&q=80", time: "09:12:45 AM", status: "Late", location: "Remote Work" },
  { name: "Nitin Khambhayta", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&h=80&q=80", time: "08:45:03 AM", status: "Verified", location: "Mumbai HQ" },
];

export const InteractiveDashboard: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<"analytics" | "qr" | "erp">("analytics");
  
  // Analytics State
  const [boostLevel, setBoostLevel] = useState(1);
  const [analyticsData, setAnalyticsData] = useState(generateAnalyticsData(1));
  const [isBoosting, setIsBoosting] = useState(false);

  // QR Attendance State
  const [scans, setScans] = useState<Participant[]>(INITIAL_SCANS);
  const [qrCodeId, setQrCodeId] = useState("EW-SECURE-9941");
  const [secondsRemaining, setSecondsRemaining] = useState(5);

  // ERP State
  const [inventory, setInventory] = useState([
    { id: "1", name: "Enterprise CMS Core", stock: 85, category: "License", health: "Optimal" },
    { id: "2", name: "Cloud QR Gateway Server", stock: 12, category: "API Gateway", health: "High Traffic" },
    { id: "3", name: "Ved Web Portal Cache Node", stock: 94, category: "CDN Edge", health: "Optimal" },
    { id: "4", name: "RV Vinus DB Replica Cluster", stock: 40, category: "MySQL Multi-AZ", health: "Synchronized" }
  ]);

  // Prevent hydration mismatches
  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle analytics boost animation
  const handleBoost = () => {
    setIsBoosting(true);
    const nextLevel = boostLevel === 1.5 ? 1 : 1.5;
    setBoostLevel(nextLevel);
    setAnalyticsData(generateAnalyticsData(nextLevel));
    setTimeout(() => {
      setIsBoosting(false);
    }, 600);
  };

  // QR code auto-rotating token simulator
  useEffect(() => {
    if (!mounted) return;
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          setQrCodeId(`EW-SECURE-${Math.floor(1000 + Math.random() * 9000)}`);
          return 5;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [mounted]);

  // Simulate scanning of QR card
  const handleRandomScan = () => {
    const names = ["Aarav Shah", "Priya Sharma", "Vikram Rathore", "Lisa Gonsalves", "Sameer Patel", "Komal Jha"];
    const locations = ["Mumbai HQ", "Pune Office", "Remote Work", "Bangalore Tech-Hub"];
    const avatars = [
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&h=80&q=80",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=80",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&h=80&q=80",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=80&h=80&q=80"
    ];
    
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomLoc = locations[Math.floor(Math.random() * locations.length)];
    const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];
    const now = new Date();
    const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    
    const newScan: Participant = {
      name: randomName,
      avatar: randomAvatar,
      time: formattedTime,
      status: Math.random() > 0.15 ? "Verified" : "Late",
      location: randomLoc
    };

    setScans((prev) => [newScan, ...prev.slice(0, 3)]);
  };

  const handleAdjustStock = (id: string, delta: number) => {
    setInventory((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newStock = Math.max(0, Math.min(100, item.stock + delta));
          let nextHealth = "Optimal";
          if (newStock < 30) nextHealth = "Critical Restock";
          else if (newStock > 80) nextHealth = "Optimal";
          else nextHealth = "Adequate";
          return { ...item, stock: newStock, health: nextHealth };
        }
        return item;
      })
    );
  };

  if (!mounted) {
    return (
      <div id="live-interactive-mockup" className="relative w-full max-w-5xl mx-auto px-1 md:px-4 py-3">
        <div className="bg-white dark:bg-[#0B0F19] border border-gray-200 dark:border-slate-800 rounded-2xl shadow-2xl h-[450px] animate-pulse" />
      </div>
    );
  }

  return (
    <div id="live-interactive-mockup" className="relative w-full max-w-5xl mx-auto px-1 md:px-4 py-3">
      {/* Container window */}
      <div className="bg-white dark:bg-[#0B0F19] border border-gray-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-md">
        
        {/* Top Window Chrome Bar */}
        <div className="bg-gray-50 dark:bg-[#111827] border-b border-gray-205 dark:border-slate-800/80 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-400 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-400 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-green-400 inline-block"></span>
            <div className="hidden sm:flex items-center ml-4 gap-1.5 px-3 py-1 bg-white dark:bg-[#161F30] border border-gray-200 dark:border-slate-800 rounded-lg text-[11px] font-mono text-gray-500 dark:text-slate-400">
              <span className="text-green-500 font-bold inline-block animate-ping w-1.5 h-1.5 rounded-full mr-1"></span>
              demo.elitewavetech.io/dash
            </div>
          </div>
          
          {/* Main Navigation Tabs */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab("analytics")}
              className={`px-3 py-1 rounded-md text-[11px] md:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                activeTab === "analytics"
                  ? "bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white shadow-sm"
                  : "text-gray-600 dark:text-slate-350 hover:bg-gray-150 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              Analytics
            </button>
            <button
              onClick={() => setActiveTab("qr")}
              className={`px-3 py-1 rounded-md text-[11px] md:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                activeTab === "qr"
                  ? "bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white shadow-sm"
                  : "text-gray-600 dark:text-slate-355 hover:bg-gray-150 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              QR Attendance
            </button>
            <button
              onClick={() => setActiveTab("erp")}
              className={`px-3 py-1 rounded-md text-[11px] md:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                activeTab === "erp"
                  ? "bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white shadow-sm"
                  : "text-gray-600 dark:text-slate-355 hover:bg-gray-150 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              ERP Systems
            </button>
          </div>

          <div className="flex items-center gap-2 text-gray-400">
            <Clock className="w-4 h-4 text-gray-500 dark:text-slate-400 hidden sm:inline" />
            <span className="text-[11px] font-mono text-gray-500 dark:text-slate-400 hidden sm:inline">Live Sync</span>
          </div>
        </div>

        {/* Dynamic Panel Content */}
        <div className="p-4 md:p-6 bg-gradient-to-b from-white to-gray-50 dark:from-[#0B0F19] dark:to-[#080C14] min-h-[350px]">
          
          {/* TAB 1: WEB ANALYTICS */}
          {activeTab === "analytics" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Stat blocks Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-[#111827] p-4 rounded-xl border border-gray-205 dark:border-slate-800/80 shadow-sm">
                  <div className="flex items-center justify-between text-gray-400 mb-1">
                    <span className="text-xs font-semibold text-gray-550 dark:text-slate-400">Weekly Visitors</span>
                    <Users className="w-4 h-4 text-[#4F46E5]" />
                  </div>
                  <div className="text-xl md:text-2xl font-bold font-display text-gray-900 dark:text-white">
                    {analyticsData[4].Visitors + analyticsData[5].Visitors}
                  </div>
                  <div className="text-[10px] font-bold text-green-600 dark:text-green-400 mt-1 flex items-center">
                    <TrendingUp className="w-3 h-3 mr-0.5 inline" /> +18.4% this week
                  </div>
                </div>

                <div className="bg-white dark:bg-[#111827] p-4 rounded-xl border border-gray-205 dark:border-slate-800/80 shadow-sm">
                  <div className="flex items-center justify-between text-gray-400 mb-1">
                    <span className="text-xs font-semibold text-gray-550 dark:text-slate-400">Conversions</span>
                    <ShoppingBag className="w-4 h-4 text-[#7C3AED]" />
                  </div>
                  <div className="text-xl md:text-2xl font-bold font-display text-gray-900 dark:text-white">
                    {boostLevel > 1 ? "1,260" : "890"}
                  </div>
                  <div className="text-[10px] font-bold text-green-600 dark:text-green-400 mt-1 flex items-center">
                    <TrendingUp className="w-3 h-3 mr-0.5 inline" /> +24% increase
                  </div>
                </div>

                <div className="bg-white dark:bg-[#111827] p-4 rounded-xl border border-gray-205 dark:border-slate-800/80 shadow-sm">
                  <div className="flex items-center justify-between text-gray-400 mb-1">
                    <span className="text-xs font-semibold text-gray-550 dark:text-slate-400">Server Latency</span>
                    <Server className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
                  </div>
                  <div className="text-xl md:text-2xl font-bold font-display text-emerald-600 dark:text-emerald-400 font-mono">
                    14ms
                  </div>
                  <div className="text-[10px] text-gray-500 dark:text-slate-400 mt-1 font-medium">
                    Optimized Edge Cache
                  </div>
                </div>

                <div className="bg-white dark:bg-[#111827] p-4 rounded-xl border border-gray-205 dark:border-slate-800/80 shadow-sm">
                  <div className="flex items-center justify-between text-gray-400 mb-1">
                    <span className="text-xs font-semibold text-gray-550 dark:text-slate-400">Lead Conv. Rate</span>
                    <Zap className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
                  </div>
                  <div className="text-xl md:text-2xl font-bold font-display text-gray-900 dark:text-white">
                    {(boostLevel * 16.5).toFixed(1)}%
                  </div>
                  <div className="text-[10px] font-bold text-indigo-650 dark:text-indigo-400 mt-1">
                    Industry Top Tier
                  </div>
                </div>
              </div>

              {/* Main Chart Area */}
              <div className="bg-white dark:bg-[#111827] p-4 rounded-xl border border-gray-205 dark:border-slate-800/80 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-800 dark:text-slate-205">Traffic Acquisition Streams</h4>
                    <p className="text-xs text-gray-500 dark:text-slate-450">Organic vs Ad Conversions</p>
                  </div>
                  
                  {/* Dynamic Boost Trigger */}
                  <button
                    onClick={handleBoost}
                    disabled={isBoosting}
                    className="flex items-center gap-1 px-3 py-1.5 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-250 dark:border-indigo-900/60 hover:bg-indigo-100/50 dark:hover:bg-indigo-900/40 text-[#4F46E5] dark:text-[#7C3AED] rounded-lg text-xs font-bold select-none transition-all duration-200 cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isBoosting ? "animate-spin" : ""}`} />
                    {boostLevel > 1 ? "Reset Multiplier" : "Simulate Ad Campaign"}
                  </button>
                </div>

                <div className="w-full h-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={analyticsData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                      <defs>
                        <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorConversions" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                      <XAxis dataKey="name" fontSize={11} stroke="#9CA3AF" />
                      <YAxis fontSize={11} stroke="#9CA3AF" />
                      <Tooltip />
                      <Area type="monotone" dataKey="Visitors" stroke="#4F46E5" strokeWidth={2} fillOpacity={1} fill="url(#colorVisitors)" name="Visitors" />
                      <Area type="monotone" dataKey="Conversions" stroke="#7C3AED" strokeWidth={2} fillOpacity={1} fill="url(#colorConversions)" name="Conversions" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: QR ATTENDANCE SYSTEM */}
          {activeTab === "qr" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <div className="bg-white dark:bg-[#111827] p-5 rounded-2xl border border-gray-205 dark:border-slate-800/80 shadow-sm flex flex-col items-center justify-center text-center">
                <div className="mb-2">
                  <span className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-[#4F46E5] dark:text-[#7C3AED] border border-indigo-100 dark:border-indigo-900/40 rounded-full text-[10px] font-mono tracking-wider uppercase">
                    Scan Station Active
                  </span>
                </div>
                <h4 className="text-base font-semibold text-gray-800 dark:text-slate-205">Dynamic QR Terminal</h4>
                <p className="text-xs text-gray-500 dark:text-slate-450 max-w-xs mt-1 mb-5">
                  Scan through EliteWave companion client apps. Refreshes secure auth token to prevent fraud.
                </p>

                {/* Animated QR frame mockup */}
                <div className="relative p-4 bg-gray-50 dark:bg-slate-900/50 rounded-2xl border-2 border-dashed border-gray-300 dark:border-slate-700 flex items-center justify-center bg-radial from-white to-gray-50 dark:from-[#111827] dark:to-slate-900">
                  <div className="p-3 bg-white dark:bg-[#161F30] border border-gray-200 dark:border-slate-800 rounded-xl shadow-md">
                    <QrCode className="w-32 h-32 text-gray-900 dark:text-gray-100 transition-all duration-300" />
                  </div>
                  
                  {/* Countdown pill */}
                  <div className="absolute -bottom-3 px-3 py-1 bg-gray-900 dark:bg-slate-800 text-white dark:text-slate-200 text-[10px] font-bold font-mono rounded-full flex items-center gap-1 shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-pulse"></span>
                    Expires: {secondsRemaining}s
                  </div>
                </div>

                <div className="mt-8 w-full">
                  <button
                    onClick={handleRandomScan}
                    className="w-full py-2 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] hover:from-[#4338CA] hover:to-[#6D28D9] text-white font-bold text-xs rounded-xl shadow-md transition-all duration-200 transform active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> Simulate Scan Success
                  </button>
                </div>
              </div>

              {/* Scanned Log list */}
              <div className="bg-white dark:bg-[#111827] p-5 rounded-2xl border border-gray-205 dark:border-slate-800/80 shadow-sm flex flex-col">
                <div className="flex items-center justify-between mb-4 border-b border-gray-100 dark:border-slate-800/80 pb-3">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-800 dark:text-slate-205">Real-Time Access Log</h4>
                    <p className="text-xs text-gray-505 dark:text-slate-450 font-medium">Live employee scanning status</p>
                  </div>
                  <span className="px-2 py-0.5 bg-green-50 dark:bg-emerald-950/40 text-green-700 dark:text-emerald-450 border border-green-100 dark:border-emerald-950/30 rounded-md text-[10px] font-mono">
                    ONLINE
                  </span>
                </div>

                <div className="space-y-3 flex-1 overflow-y-auto max-h-[240px] pr-1">
                  <AnimatePresence initial={false}>
                    {scans.map((scan) => (
                      <motion.div
                        key={scan.name + scan.time}
                        initial={{ opacity: 0, x: -10, height: 0 }}
                        animate={{ opacity: 1, x: 0, height: "auto" }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.3 }}
                        className="flex items-center justify-between p-2.5 bg-gray-50 dark:bg-slate-900/40 rounded-xl border border-gray-100 dark:border-slate-850 hover:border-indigo-150 dark:hover:border-slate-700 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={scan.avatar}
                            alt={scan.name}
                            className="w-8 h-8 rounded-full border border-gray-200 dark:border-slate-700 object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <div className="text-xs font-bold text-gray-800 dark:text-slate-200 leading-tight">
                              {scan.name}
                            </div>
                            <div className="text-[10px] text-gray-400 dark:text-slate-500 mt-0.5 font-semibold">
                              {scan.location} • <span className="font-mono">{scan.time}</span>
                            </div>
                          </div>
                        </div>

                        <div>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[9px] font-bold flex items-center gap-0.5 ${
                              scan.status === "Verified"
                                ? "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/40"
                                : "bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 border border-amber-100 dark:border-amber-900/40"
                            }`}
                          >
                            <CheckCircle className="w-3 h-3" />
                            {scan.status}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: ERP SYSTEMS */}
          {activeTab === "erp" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/40 p-4 rounded-xl gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] rounded-lg text-white">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-indigo-950 dark:text-indigo-200">ERP Micro-Replica Environment</h4>
                    <p className="text-xs text-indigo-700 dark:text-slate-350 font-normal">Real-time assets, microservice containers, and edge cache status.</p>
                  </div>
                </div>
                <div className="text-xs font-mono text-[#4F46E5] dark:text-[#7C3AED] bg-white/70 dark:bg-slate-900/80 px-2.5 py-1 rounded-md border border-indigo-150 dark:border-slate-800/60 font-bold">
                  Cluster ID: ew-ap-east-1
                </div>
              </div>

              {/* Inventory Stock Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {inventory.map((item) => (
                  <div key={item.id} className="bg-white dark:bg-[#111827] p-4 rounded-xl border border-gray-205 dark:border-slate-800/80 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <div>
                          <h5 className="text-xs font-bold text-gray-800 dark:text-slate-205 leading-snug">{item.name}</h5>
                          <span className="text-[10px] text-gray-400 dark:text-slate-500 uppercase font-mono">{item.category}</span>
                        </div>
                        <span
                          className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                            item.health === "Optimal" || item.health === "Synchronized"
                              ? "bg-green-50 dark:bg-emerald-950/20 text-green-700 dark:text-emerald-400 border border-green-150 dark:border-emerald-900/40"
                              : item.health === "High Traffic"
                              ? "bg-amber-50 dark:bg-amber-950/20 text-amber-705 dark:text-amber-400 border border-amber-150 dark:border-amber-900/40"
                              : "bg-rose-50 dark:bg-rose-955/20 text-rose-700 dark:text-rose-400 border border-rose-150 dark:border-rose-900/40"
                          }`}
                        >
                          {item.health}
                        </span>
                      </div>

                      {/* Stock Level Slider */}
                      <div className="mt-4">
                        <div className="flex justify-between text-[11px] text-gray-500 dark:text-slate-450 mb-1 font-semibold">
                          <span>Bandwidth / Capacity Scale</span>
                          <span className="font-mono">{item.stock}%</span>
                        </div>
                        <div className="w-full bg-gray-150 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              item.stock > 70
                                ? "bg-gradient-to-r from-[#4F46E5] to-[#7C3AED]"
                                : item.stock > 30
                                ? "bg-indigo-650"
                                : "bg-rose-505"
                            }`}
                            style={{ width: `${item.stock}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Stock quick controls */}
                    <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-gray-100 dark:border-slate-800">
                      <button
                        onClick={() => handleAdjustStock(item.id, -10)}
                        className="p-1 px-2.5 border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 text-xs font-semibold text-gray-650 dark:text-slate-300 select-none transition-colors cursor-pointer rounded-md"
                      >
                        -10%
                      </button>
                      <button
                        onClick={() => handleAdjustStock(item.id, 10)}
                        className="p-1 px-2.5 bg-gray-900 dark:bg-slate-850 border border-gray-900 dark:border-slate-705 text-white hover:bg-gray-800 dark:hover:bg-slate-900 rounded-lg text-xs font-semibold select-none transition-colors cursor-pointer"
                      >
                        +10%
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

        </div>

        {/* Lower features strip */}
        <div className="bg-gray-50 dark:bg-[#111827] border-t border-gray-155 dark:border-slate-800/85 px-4 py-3 flex flex-wrap gap-4 justify-between text-gray-500 dark:text-slate-400 text-[11px] font-bold">
          <div className="flex items-center gap-1 text-gray-650 dark:text-slate-350">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4F46E5]"></span> Responsive Interface
          </div>
          <div className="flex items-center gap-1 text-gray-655 dark:text-slate-350">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]"></span> Live Telemetry Feeds
          </div>
          <div className="flex items-center gap-1 text-gray-655 dark:text-slate-350">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6366F1]"></span> Secure OAuth Ready
          </div>
          <div className="flex items-center gap-1 text-gray-655 dark:text-slate-350">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> 99.99% Cloud Service-Level SLA
          </div>
        </div>

      </div>
    </div>
  );
};
