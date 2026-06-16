import React from "react";
import { LayoutDashboard, GraduationCap, Sparkles, Notebook, User } from "lucide-react";

interface BottomNavProps {
  activeTab: "hub" | "ai" | "dashboard";
  setActiveTab: (tab: "hub" | "ai" | "dashboard") => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-40px)] max-w-md rounded-full px-6 py-3.5 z-50 bg-surface-container-low/60 backdrop-blur-[40px] border border-white/5 shadow-[0_20px_60px_-15px_rgba(186,203,190,0.15)] flex justify-between items-center">
      {/* Dashboard View trigger */}
      <button
        onClick={() => setActiveTab("dashboard")}
        className={`flex flex-col items-center justify-center w-12 h-12 transition-all duration-300 ${
          activeTab === "dashboard" ? "text-primary scale-110" : "text-on-surface-variant opacity-60 hover:text-primary"
        }`}
      >
        <LayoutDashboard size={22} />
      </button>

      {/* Academic Hub view trigger */}
      <button
        onClick={() => setActiveTab("hub")}
        className={`flex flex-col items-center justify-center w-12 h-12 transition-all duration-300 ${
          activeTab === "hub" ? "text-primary scale-110" : "text-on-surface-variant opacity-60 hover:text-primary"
        }`}
      >
        <GraduationCap size={24} />
      </button>

      {/* Central Star Sparkle FAB (KAI assistant) */}
      <button
        onClick={() => setActiveTab("ai")}
        className="relative flex flex-col items-center justify-center w-14 h-14 -mt-7 group"
      >
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
        <div className={`relative w-full h-full rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 active:scale-95 hover:scale-105 border-4 border-background ${
          activeTab === "ai" 
            ? "bg-primary text-background" 
            : "bg-on-background text-background"
        }`}>
          <Sparkles size={20} className="animate-pulse" />
        </div>
      </button>

      {/* Calendar note icon shortcut (Toggles timetable or assignment modal helper) */}
      <button
        onClick={() => {
          setActiveTab("hub");
        }}
        className="flex flex-col items-center justify-center w-12 h-12 text-on-surface-variant opacity-60 hover:text-primary transition-all duration-300"
      >
        <Notebook size={22} />
      </button>

      {/* Profile quick mock state indicator */}
      <button
        onClick={() => {
          alert("KAI Synchronization Protocol Status: Synced & Healthy.");
        }}
        className="flex flex-col items-center justify-center w-12 h-12 text-on-surface-variant opacity-60 hover:text-primary transition-all duration-300"
      >
        <User size={22} />
      </button>
    </nav>
  );
};
