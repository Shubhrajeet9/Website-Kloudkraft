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
  LogOut,
} from "lucide-react";

/**
 * LabsKraftMockUI: High-fidelity redesign matching reference screenshot.
 * Scaled up for maximum visibility in hero scroll container.
 */
const LabsKraftMockUI = () => {
  const stats = [
    {
      icon: <Users className="text-blue-600 shrink-0" size={16} />,
      label: "TOTAL CANDIDATES",
      value: "99",
      badge: "Live",
      badgeColor: "bg-emerald-50 text-emerald-600 border-emerald-100",
      iconBg: "bg-blue-50"
    },
    {
      icon: <FileText className="text-indigo-600 shrink-0" size={16} />,
      label: "TOTAL ASSESSMENTS",
      value: "14",
      badge: "Ready",
      badgeColor: "bg-emerald-50 text-emerald-600 border-emerald-100",
      iconBg: "bg-indigo-50"
    },
    {
      icon: <CheckCircle2 className="text-purple-600 shrink-0" size={16} />,
      label: "TOTAL SUBMISSIONS",
      value: "2287",
      badge: "Active",
      badgeColor: "bg-emerald-50 text-emerald-600 border-emerald-100",
      iconBg: "bg-purple-50"
    },
    {
      icon: <Clock className="text-emerald-600 shrink-0" size={16} />,
      label: "AVG. TIME (MIN)",
      value: "21.4",
      badge: "Avg",
      badgeColor: "bg-emerald-50 text-emerald-600 border-emerald-100",
      iconBg: "bg-emerald-50"
    }
  ];

  const recentActivity = [
    {
      title: "loud-vm-kraft102 completed an assessment",
      desc: "Assessment submission recorded. Full report available in the analytics tab.",
      time: "2h ago",
    },
    {
      title: "loud-vm-kraft102 completed an assessment",
      desc: "Assessment submission recorded. Full report available in the analytics tab.",
      time: "2h ago",
    }
  ];

  const barData = [
    { h: 45, day: "TUE" },
    { h: 85, day: "WED", active: true },
    { h: 35, day: "MON" },
  ];

  return (
    <div className="flex h-full w-full bg-[#fcfdfe] relative font-sans overflow-hidden">
        
        {/* Sidebar */}
        <div className="flex w-64 bg-white border-r border-gray-100 flex-col py-8 px-6 shrink-0">
          <div className="mb-10">
            <h1 className="text-[#991b1b] font-bold text-2xl tracking-tight">
               LabsKraft
            </h1>
          </div>
          
          <nav className="flex-1 space-y-2">
            {[
              { icon: <LayoutGrid size={18} />, label: "Dashboard", active: true },
              { icon: <Monitor size={18} />, label: "Virtual Machine" },
              { icon: <Key size={18} />, label: "Kloud Console" },
              { icon: <Cloud size={18} />, label: "Kloud Labs" },
              { icon: <BookOpen size={18} />, label: "Content Bank" },
              { icon: <ClipboardCheck size={18} />, label: "Assessment" },
              { icon: <Code size={18} />, label: "Kode" },
            ].map((item, i) => (
              <div
                key={i}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all border border-transparent ${
                  item.active 
                    ? "bg-[#2563eb] text-white shadow-lg shadow-blue-200" 
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <span className={item.active ? "text-white" : "text-gray-400"}>
                  {item.icon}
                </span>
                <span className="font-semibold text-sm">{item.label}</span>
              </div>
            ))}
          </nav>
          
          <div className="pt-6 border-t border-gray-100 mt-auto">
            <div className="bg-[#f8fafc] rounded-2xl p-4 flex items-center justify-between border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center overflow-hidden shadow-sm">
                   <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-900 leading-none">loud-vm-kraft102</span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-1">Admin</span>
                </div>
              </div>
              <LogOut size={14} className="text-gray-400 cursor-pointer hover:text-red-500" />
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden bg-[#fcfdfe]">
          
          {/* Top Header */}
          <div className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-10 shrink-0">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-bold text-gray-900 pr-4 border-r border-gray-100">Overview</h2>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4 text-gray-400">
                <RefreshCcw size={18} className="cursor-pointer hover:text-blue-600 transition-colors" />
                <Sun size={18} className="cursor-pointer hover:text-blue-600 transition-colors" />
              </div>
              <button className="bg-[#2563eb] text-white px-6 py-3 rounded-[14px] font-bold text-sm shadow-xl shadow-blue-100 flex items-center gap-2 hover:bg-blue-700 transition-all active:scale-95 uppercase tracking-wide">
                <Plus size={18} />
                New Assessment
              </button>
            </div>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-10 space-y-8 custom-scrollbar">
            
            {/* Stats Row */}
            <div className="grid grid-cols-4 gap-6">
              {stats.map((s, i) => (
                <div key={i} className="bg-white p-6 rounded-[28px] border border-gray-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
                   <div className="flex justify-between items-start mb-6">
                      <div className={`w-12 h-12 ${s.iconBg} rounded-2xl flex items-center justify-center shadow-sm`}>
                        {s.icon}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${s.badgeColor} flex items-center gap-1`}>
                         <TrendingUp size={10} /> {s.badge}
                      </span>
                   </div>
                   <div className="space-y-1">
                      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">
                        {s.label}
                      </div>
                      <div className="text-3xl font-black text-gray-900 tracking-tight">
                        {s.value}
                      </div>
                   </div>
                   {/* Dotted grid background for stats cards like in Alytics */}
                   <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
                </div>
              ))}
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-12 gap-8">
              
              {/* Activity Chart Card */}
              <div className="col-span-8 bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm flex flex-col h-[400px] relative overflow-hidden">
                <div className="flex justify-between items-start mb-10 relative z-10">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Platform Activity</h3>
                    <p className="text-xs text-gray-400 font-medium">Assessment engagement over the last 7 days</p>
                  </div>
                  <div className="bg-gray-900 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg relative">
                     36 Events
                     <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-gray-900" />
                  </div>
                </div>
                
                <div className="flex-1 flex items-end justify-around px-8 gap-4 min-h-[160px] pb-4 relative z-10">
                   {barData.map((bar, i) => (
                      <div key={i} className="flex flex-col items-center group/bar w-20">
                         <div className="relative w-full flex flex-col items-center h-full justify-end">
                            <motion.div 
                               initial={{ height: 0 }}
                               animate={{ height: `${bar.h}%` }}
                               transition={{ duration: 1, delay: i * 0.1, ease: "circOut" }}
                               className={`w-16 rounded-full relative z-10 ${
                                  bar.active ? "bg-[#2563eb] shadow-xl shadow-blue-200" : "bg-blue-100"
                               }`}
                            />
                         </div>
                         <span className="text-[11px] font-bold text-gray-400 mt-6 tracking-widest uppercase">{bar.day}</span>
                      </div>
                   ))}
                </div>
                {/* Dotted grid background */}
                <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
              </div>

              {/* Recent Activity Card */}
              <div className="col-span-4 bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm flex flex-col relative overflow-hidden">
                <h3 className="text-lg font-bold text-gray-900 mb-8 tracking-tight relative z-10">Recent Activity</h3>
                <div className="space-y-8 relative z-10">
                  {recentActivity.map((act, i) => (
                    <div key={i} className="flex gap-4 relative group">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0 mt-2 shadow-lg shadow-emerald-100 ring-4 ring-emerald-50" />
                      <div className="flex flex-col gap-1">
                        <p className="text-[13px] font-bold text-gray-900 leading-snug group-hover:text-blue-600 transition-colors">
                          {act.title}
                        </p>
                        <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
                          {act.desc}
                        </p>
                        <span className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-wider">{act.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
                {/* Dotted grid background */}
                <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
              </div>
            </div>

          </div>
        </div>

        <style jsx>{`
            .custom-scrollbar::-webkit-scrollbar { width: 4px; }
            .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
            .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
            .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
        `}</style>
    </div>
  );
};

// Add missing TrendingUp import to the main component block
import { TrendingUp } from "lucide-react";

export default LabsKraftMockUI;
