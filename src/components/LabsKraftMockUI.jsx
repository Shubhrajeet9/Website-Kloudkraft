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
  TrendingUp,
} from "lucide-react";

/**
 * LabsKraftMockUI: Optimized sidebar for small and mid screens.
 */
const LabsKraftMockUI = () => {
  const stats = [
    {
      icon: <Users className="text-blue-600 shrink-0" size={12} />,
      label: "TOTAL CANDIDATES",
      value: "71",
      badge: "Live",
      badgeColor: "bg-emerald-50 text-emerald-600 border-emerald-100",
      iconBg: "bg-blue-50"
    },
    {
      icon: <FileText className="text-indigo-600 shrink-0" size={12} />,
      label: "TOTAL ASSESSMENTS",
      value: "74",
      badge: "Ready",
      badgeColor: "bg-emerald-50 text-emerald-600 border-emerald-100",
      iconBg: "bg-indigo-50"
    },
    {
      icon: <CheckCircle2 className="text-purple-600 shrink-0" size={12} />,
      label: "TOTAL SUBMISSIONS",
      value: "1944",
      badge: "Active",
      badgeColor: "bg-emerald-50 text-emerald-600 border-emerald-100",
      iconBg: "bg-purple-50"
    },
    {
      icon: <Clock className="text-emerald-600 shrink-0" size={12} />,
      label: "AVG. TIME (MIN)",
      value: "21.6",
      badge: "Avg",
      badgeColor: "bg-emerald-50 text-emerald-600 border-emerald-100",
      iconBg: "bg-emerald-50"
    }
  ];

  const recentActivity = [
    {
      title: "hcl-lgf16-user19 completed W6D5",
      desc: "Recorded successfully.",
    },
    {
      title: "hcl-lgf09-user5 completed W6D6",
      desc: "Recorded successfully.",
    }
  ];

  const barData = [
    { h: 45, day: "THU" },
    { h: 85, day: "FRI" },
    { h: 35, day: "SAT" },
    { h: 40, day: "MON" },
    { h: 100, day: "TUE", active: true },
  ];

  return (
    <div className="flex h-full bg-[#fcfdfe] relative overflow-hidden font-sans border border-gray-100/50">
        
        {/* Responsive Sidebar - Expand at MD (Tablet) instead of LG */}
        <div className="flex w-10 sm:w-12 md:w-40 bg-white border-r border-gray-100 flex-col py-4 px-1.5 sm:px-2 md:px-3 shrink-0 transition-all duration-300">
          <div className="mb-6 px-0.5 sm:px-1 md:px-2">
            <h1 className="text-red-600 font-bold tracking-tight text-center md:text-left">
               <span className="block md:hidden text-lg">L</span>
               <span className="hidden md:block text-base">LabsKraft</span>
            </h1>
          </div>
          
          <nav className="flex-1 space-y-1 md:space-y-0.5 overflow-y-auto custom-scrollbar">
            {[
              { icon: <LayoutGrid size={12} />, label: "Dashboard", active: true },
              { icon: <Monitor size={12} />, label: "VM" },
              { icon: <Key size={12} />, label: "Console" },
              { icon: <Cloud size={12} />, label: "Labs" },
              { icon: <BookOpen size={12} />, label: "Content" },
              { icon: <ClipboardCheck size={12} />, label: "Assessment" },
              { icon: <Code size={12} />, label: "Kode" },
            ].map((item, i) => (
              <div
                key={i}
                className={`flex items-center justify-center md:justify-start gap-2 px-1 py-1.5 sm:py-2 md:px-3 md:py-1.5 rounded-lg cursor-pointer transition-all ${
                  item.active 
                    ? "bg-blue-600 text-white shadow-md shadow-blue-200" 
                    : "text-gray-400 hover:bg-gray-50 hover:text-gray-800"
                }`}
                title={item.label}
              >
                {item.icon}
                <span className="hidden md:block font-semibold text-[9px] truncate">{item.label}</span>
              </div>
            ))}
          </nav>
          
          <div className="pt-4 border-t border-gray-50 flex-shrink-0">
            <div className="bg-gray-50 rounded-lg p-1 md:p-2 flex items-center justify-center md:justify-between">
              <div className="flex items-center gap-1.5 min-w-0">
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 overflow-hidden shrink-0">
                   <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" />
                </div>
                <div className="hidden md:block min-w-0">
                  <div className="text-[8px] font-bold text-gray-900 leading-tight truncate">Admin</div>
                </div>
              </div>
              <LogOut size={10} className="hidden md:block text-gray-300 cursor-pointer hover:text-red-500 shrink-0" />
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col bg-[#fcfdfe] relative overflow-hidden">
          
          {/* Top Header */}
          <div className="h-8 sm:h-10 border-b border-gray-50 flex items-center justify-between px-3 sm:px-4 shrink-0">
            <h2 className="text-[8px] sm:text-[10px] font-extrabold text-gray-900 tracking-tight uppercase">Dashboard</h2>
            <div className="flex items-center gap-2 shrink-0">
              <button className="bg-blue-600 text-white px-2 py-0.5 sm:py-1 rounded-md font-bold text-[7px] sm:text-[8px] shadow-sm shadow-blue-100 flex items-center gap-1 hover:bg-blue-700 transition-all shrink-0 uppercase tracking-tighter">
                <Plus size={10} />
                <span className="hidden xs:inline">New Lab</span>
                <span className="xs:hidden">New</span>
              </button>
            </div>
          </div>

          {/* Scrolling Main Body */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 custom-scrollbar">
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
              {stats.map((s, i) => (
                <div key={i} className="bg-white p-2.5 sm:p-3 rounded-xl border border-gray-100 shadow-sm relative overflow-hidden group/stat">
                   <div className="flex justify-between items-start mb-2 relative z-10">
                      <div className={`w-5 h-5 sm:w-6 sm:h-6 ${s.iconBg} rounded-lg flex items-center justify-center shadow-sm shrink-0`}>
                        {s.icon}
                      </div>
                   </div>
                   <div className="space-y-0.5 relative z-10">
                      <div className="text-[6px] sm:text-[7px] font-bold text-gray-400 uppercase tracking-wide leading-tight px-0.5">
                        {s.label}
                      </div>
                      <div className="text-[10px] sm:text-sm font-black text-gray-900 leading-tight">
                        {s.value}
                      </div>
                   </div>
                </div>
              ))}
            </div>

            {/* Activities Section */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4">
              
              {/* Activity Bar Chart */}
              <div className="col-span-1 md:col-span-12 lg:col-span-7 bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col min-h-[140px]">
                <div className="mb-3">
                  <h3 className="text-[9px] sm:text-[11px] font-bold text-gray-900 mb-0.5 truncate">Platform Activity</h3>
                  <p className="text-[7px] sm:text-[8px] text-gray-400 font-medium italic truncate opacity-70">Engagement - 7 Days</p>
                </div>
                
                <div className="flex-1 flex items-end justify-between px-1 gap-1.5 min-h-[60px] relative pb-1 mb-1 border-b border-gray-50">
                   {barData.map((bar, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center group/bar max-w-[32px] mx-auto">
                         <div className="relative w-full flex flex-col items-center h-[70px] justify-end">
                            <motion.div 
                               initial={{ height: 0 }}
                               animate={{ height: `${bar.h}%` }}
                               transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                               style={{ height: `${bar.h}%` }}
                               className={`w-full max-w-[10px] sm:max-w-[16px] rounded-t-sm sm:rounded-t-md relative z-10 ${
                                  bar.active ? "bg-blue-600 shadow-sm shadow-blue-100" : "bg-blue-100"
                               }`}
                            />
                         </div>
                         <span className="text-[5px] sm:text-[7px] font-bold text-gray-400 mt-2">{bar.day}</span>
                      </div>
                   ))}
                </div>
              </div>

              {/* Reports Mockup */}
              <div className="col-span-1 md:col-span-12 lg:col-span-5 bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col">
                <h3 className="text-[9px] sm:text-[11px] font-black text-gray-900 tracking-tight mb-3 uppercase">Reports</h3>
                <div className="space-y-2">
                  {recentActivity.map((act, i) => (
                    <div key={i} className="flex gap-1.5 relative">
                      <div className="w-1 h-1 rounded-full bg-emerald-500 shrink-0 mt-1 shadow-sm shadow-emerald-100" />
                      <div className="min-w-0">
                        <p className="text-[8px] sm:text-[9px] font-bold text-gray-800 leading-tight truncate">
                          {act.title}
                        </p>
                        <p className="text-[7px] sm:text-[8px] text-gray-400 leading-tight font-medium opacity-80 truncate">
                          {act.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Decorative Glows */}
          <div className="absolute top-0 right-0 w-16 h-16 bg-blue-100/10 rounded-full blur-xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-16 h-16 bg-indigo-100/10 rounded-full blur-xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
        </div>

        {/* Custom scrollbar */}
        <style jsx>{`
            .custom-scrollbar::-webkit-scrollbar { width: 2px; }
            .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
            .custom-scrollbar::-webkit-scrollbar-thumb { background: #f1f3f5; border-radius: 10px; }
            .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #e9ecef; }
        `}</style>
    </div>
  );
};

export default LabsKraftMockUI;
