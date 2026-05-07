"use client";
import React from "react";
import { motion } from "framer-motion";
import { 
  LayoutGrid, 
  Monitor, 
  Key, 
  Cloud, 
  BookOpen, 
  ClipboardCheck, 
  Code, 
  RefreshCcw, 
  Sun, 
  Plus, 
  Users, 
  FileText, 
  CheckCircle2, 
  Clock, 
  TrendingUp 
} from "lucide-react";

/**
 * LabsKraftMockUI: High-fidelity redesign matching reference screenshot (Dark Premium).
 */
const LabsKraftMockUI = () => {
  const stats = [
    {
      icon: <Users className="text-blue-400 shrink-0" size={16} />,
      label: "TOTAL CANDIDATES",
      value: "100",
      badge: "Live",
      badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      iconBg: "bg-blue-500/10"
    },
    {
      icon: <FileText className="text-indigo-400 shrink-0" size={16} />,
      label: "TOTAL ASSESSMENTS",
      value: "16",
      badge: "Ready",
      badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      iconBg: "bg-indigo-500/10"
    },
    {
      icon: <CheckCircle2 className="text-purple-400 shrink-0" size={16} />,
      label: "TOTAL SUBMISSIONS",
      value: "2296",
      badge: "Active",
      badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      iconBg: "bg-purple-500/10"
    },
    {
      icon: <Clock className="text-emerald-400 shrink-0" size={16} />,
      label: "AVG. TIME (MIN)",
      value: "21.4",
      badge: "Avg",
      badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      iconBg: "bg-emerald-500/10"
    }
  ];

  const recentActivity = [
    {
      title: "labs-kraft-demo101 completed assessment",
      desc: "LGF_25_W4D5_Q_DB_Test-1. Recorded. Full report available.",
      time: "14h ago",
    },
    {
      title: "loud-vm-kraft100 completed test-5",
      desc: "Assessment submission recorded. Full report available.",
      time: "4/20/2026",
    },
    {
      title: "wipro-sqlm-user1 completed W1D1 SQL Mastery",
      desc: "Assessment submission recorded. Full report available.",
      time: "4/17/2026",
    }
  ];

  const barData = [
    { h: 30, day: "WED" },
    { h: 70, day: "THU", active: true },
    { h: 25, day: "MON" },
    { h: 25, day: "TUE" },
  ];

  return (
    <div className="flex h-full w-full bg-[#0F0F0F] relative font-sans overflow-hidden">
        {/* Subtle Fade Mask at Bottom */}
        <div className="absolute inset-x-0 bottom-0 pointer-events-none z-50 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent h-[40%]" />

        {/* Sidebar */}
        <div className="flex w-52 bg-[#141414] border-r border-white/5 flex-col py-8 px-4 shrink-0 relative z-20">
          <div className="mb-10 px-2">
            <h1 
              className="text-[#B11917] font-bold text-lg tracking-tight"
              style={{ fontFamily: "'Averia Serif Libre', serif" }}
            >
               LabsKraft
            </h1>
          </div>
          
          <nav className="flex-1 space-y-1">
            {[
              { icon: <LayoutGrid size={15} />, label: "Dashboard", active: true },
              { icon: <Monitor size={15} />, label: "Virtual Machine" },
              { icon: <Key size={15} />, label: "Kloud Console" },
              { icon: <Cloud size={15} />, label: "Kloud Labs" },
              { icon: <BookOpen size={15} />, label: "Content Bank" },
              { icon: <ClipboardCheck size={15} />, label: "Assessment" },
              { icon: <Code size={15} />, label: "Kode" },
            ].map((item, i) => (
              <div
                key={i}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg cursor-pointer transition-all ${
                  item.active 
                    ? "bg-white/10 text-white shadow-sm" 
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className={item.active ? "text-white" : "text-gray-500"}>
                  {item.icon}
                </span>
                <span className="font-medium text-[12px]">{item.label}</span>
              </div>
            ))}
          </nav>
          
          <div className="pt-6 border-t border-white/5 mt-auto">
            <div className="flex items-center gap-3 px-2">
              <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-white/10 flex items-center justify-center overflow-hidden shadow-sm">
                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-200 leading-none">loud-vm-kraft102</span>
                <span className="text-[8px] font-bold text-gray-500 uppercase tracking-wider mt-1">Admin</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden bg-[#0F0F0F] relative z-20">
          
          {/* Top Header */}
          <div className="h-16 bg-[#0F0F0F] border-b border-white/5 flex items-center justify-between px-8 shrink-0">
            <h2 className="text-lg font-bold text-white tracking-tight">Overview</h2>
            <div className="flex items-center gap-5">
              <div className="flex items-center gap-4 text-gray-500">
                <RefreshCcw size={16} className="cursor-pointer hover:text-white transition-colors" />
                <Sun size={16} className="cursor-pointer hover:text-white transition-colors" />
              </div>
              <button className="bg-[#126DFB] text-white px-5 py-2 rounded-lg font-bold text-xs shadow-lg shadow-blue-500/10 flex items-center gap-2 hover:bg-blue-600 transition-all uppercase tracking-wide">
                <Plus size={16} />
                New Assessment
              </button>
            </div>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-hidden p-8 space-y-6">
            
            {/* Stats Row */}
            <div className="grid grid-cols-4 gap-4">
              {stats.map((s, i) => (
                <div key={i} className="bg-[#191919] p-5 rounded-2xl border border-white/5 shadow-sm relative overflow-hidden group">
                   <div className="flex justify-between items-start mb-5">
                      <div className={`w-10 h-10 ${s.iconBg} rounded-xl flex items-center justify-center`}>
                        {s.icon}
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border ${s.badgeColor} flex items-center gap-1`}>
                         <TrendingUp size={9} /> {s.badge}
                      </span>
                   </div>
                   <div className="space-y-1">
                      <div className="text-[9px] font-bold text-gray-500 uppercase tracking-widest leading-none">
                        {s.label}
                      </div>
                      <div className="text-2xl font-bold text-white tracking-tight">
                        {s.value}
                      </div>
                   </div>
                </div>
              ))}
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-12 gap-6 pb-20">
              
              {/* Activity Chart Card */}
              <div className="col-span-8 bg-[#191919] p-6 rounded-[28px] border border-white/5 shadow-sm flex flex-col h-[340px]">
                <div className="mb-8">
                  <h3 className="text-base font-bold text-white mb-1">Platform Activity</h3>
                  <p className="text-[10px] text-gray-500 font-medium tracking-tight">Assessment engagement over the last 7 days</p>
                </div>
                
                <div className="flex-1 flex items-end justify-around px-4 gap-2 pb-2">
                   {barData.map((bar, i) => (
                      <div key={i} className="flex flex-col items-center w-16">
                         <motion.div 
                            initial={{ height: 0 }}
                            animate={{ height: `${bar.h}%` }}
                            transition={{ duration: 1, delay: i * 0.1, ease: "circOut" }}
                            className={`w-12 rounded-full ${
                               bar.active ? "bg-blue-500 shadow-lg shadow-blue-500/20" : "bg-white/10"
                            }`}
                         />
                         <span className="text-[9px] font-bold text-gray-600 mt-4 tracking-widest uppercase">{bar.day}</span>
                      </div>
                   ))}
                </div>
              </div>

              {/* Recent Activity Card */}
              <div className="col-span-4 bg-[#191919] p-6 rounded-[28px] border border-white/5 shadow-sm flex flex-col overflow-hidden">
                <h3 className="text-base font-bold text-white mb-6 tracking-tight">Recent Activity</h3>
                <div className="space-y-6">
                  {recentActivity.map((act, i) => (
                    <div key={i} className="flex gap-3 relative group">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5 shadow-lg shadow-emerald-500/20" />
                      <div className="flex flex-col gap-0.5">
                        <p className="text-[11px] font-bold text-gray-200 leading-snug group-hover:text-blue-400 transition-colors">
                          {act.title}
                        </p>
                        <p className="text-[10px] text-gray-500 leading-relaxed font-medium">
                          {act.desc}
                        </p>
                        <span className="text-[9px] font-bold text-gray-600 mt-1 uppercase tracking-wider">{act.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
    </div>
  );
};

export default LabsKraftMockUI;
