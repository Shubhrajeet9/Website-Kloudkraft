import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../lib/utils";

const DatePicker = ({ value, onChange, placeholder = "Pick a date", className }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(value || new Date());
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const handleDateSelect = (day) => {
    const selectedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    onChange(selectedDate);
    setIsOpen(false);
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const days = [];
  const totalDays = daysInMonth(currentMonth.getFullYear(), currentMonth.getMonth());
  const firstDay = firstDayOfMonth(currentMonth.getFullYear(), currentMonth.getMonth());

  // Padding for start of month
  for (let i = 0; i < firstDay; i++) {
    days.push(<div key={`pad-${i}`} className="h-7 w-7" />);
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 1; i <= totalDays; i++) {
    const dateToCheck = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i);
    const isPast = dateToCheck < today;
    const isSelected = value && 
      value.getDate() === i && 
      value.getMonth() === currentMonth.getMonth() && 
      value.getFullYear() === currentMonth.getFullYear();
    
    days.push(
      <button
        key={i}
        type="button"
        disabled={isPast}
        onClick={() => handleDateSelect(i)}
        className={cn(
          "h-7 w-7 rounded-full flex items-center justify-center text-[10px] transition-all",
          isSelected 
            ? "bg-[#126DFB] text-white font-bold shadow-lg shadow-blue-500/30" 
            : isPast
              ? "text-slate-300 cursor-not-allowed opacity-50"
              : "hover:bg-blue-50 text-slate-700 hover:text-[#126DFB]"
        )}
      >
        {i}
      </button>
    );
  }

  return (
    <div className={cn("relative", className)} ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-2 px-3 py-2 bg-gray-50/50 border border-gray-100 rounded-xl text-xs text-slate-700 hover:border-blue-200 transition-all focus:ring-2 focus:ring-blue-500/20 outline-none h-10"
      >
        <CalendarIcon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <span className={cn("truncate", !value && "text-slate-400")}>
          {value ? value.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }) : placeholder}
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute z-[100] mt-2 p-3 bg-white border border-gray-100 rounded-2xl shadow-2xl min-w-[240px]"
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold text-slate-900">
                {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
              </h4>
              <div className="flex gap-1">
                <button 
                  type="button" 
                  onClick={prevMonth} 
                  className="p-1 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-slate-900 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button 
                  type="button" 
                  onClick={nextMonth} 
                  className="p-1 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-slate-900 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-1">
              {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                <div key={day} className="h-7 w-7 flex items-center justify-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {days}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DatePicker;
