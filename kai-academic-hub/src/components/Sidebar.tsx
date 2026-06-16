import React from "react";
import { LayoutDashboard, GraduationCap, Sparkles } from "lucide-react";

interface SidebarProps {
  activeTab: "hub" | "ai" | "dashboard";
  setActiveTab: (tab: "hub" | "ai" | "dashboard") => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <aside className="hidden lg:flex flex-col fixed inset-y-0 left-0 z-50 w-72 bg-background/95 backdrop-blur-[32px] border-r border-white/5 shadow-2xl h-screen">
      <div className="p-8 flex flex-col h-full justify-between">
        <div className="space-y-8">
          {/* Header Profile Section */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10 bg-surface-container shadow-[0_0_15px_rgba(186,203,190,0.1)]">
              <img
                alt="User Profile"
                className="w-full h-full object-cover grayscale opacity-80"
                referrerPolicy="no-referrer"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-Bj8r6tJqAJ1-zlVUcI4XZRw_cSG4NkisA2XiE16xG2XlJBOtHqazWEoxedvGGTRI0NYcv6RkhM54hpedARGjB-ec8uy4Fd0Sr2DraVhHT3fcrtuAueKO4Yfflds9IGXFPa8pUXG-ODpxb3qtHX7zPyDZKbhhgqU86OaASuFnj-YN5YnkZ9zaCbYPwP7mtiXnVu_ybHQrITP12R9viy6Kj7UkAz_ZQDWx3SEim-48yIADGHhYcB1GaI1LBapH-6HnphbjLuboVzY"
              />
            </div>
            <div>
              <h2 className="font-display font-semibold text-primary text-lg leading-tight">Alex Astro</h2>
              <p className="text-xs text-on-surface-variant/70 tracking-wider uppercase">Academic Tier</p>
            </div>
          </div>

          {/* Navigation Options */}
          <nav className="flex flex-col gap-2">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 text-left ${
                activeTab === "dashboard"
                  ? "bg-primary/10 text-primary font-semibold border-l-2 border-primary"
                  : "text-on-surface-variant hover:bg-white/5 hover:text-on-surface"
              }`}
            >
              <LayoutDashboard size={20} className="shrink-0" />
              <span className="text-sm tracking-wide">Focus Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab("hub")}
              className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 text-left ${
                activeTab === "hub"
                  ? "bg-primary/10 text-primary font-semibold border-l-2 border-primary"
                  : "text-on-surface-variant hover:bg-white/5 hover:text-on-surface"
              }`}
            >
              <GraduationCap size={20} className="shrink-0" />
              <span className="text-sm tracking-wide">Academic Hub</span>
            </button>

            <button
              onClick={() => setActiveTab("ai")}
              className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 text-left ${
                activeTab === "ai"
                  ? "bg-primary/10 text-primary font-semibold border-l-2 border-primary"
                  : "text-on-surface-variant hover:bg-white/5 hover:text-on-surface"
              }`}
            >
              <Sparkles size={20} className="shrink-0 animate-pulse" />
              <span className="text-sm tracking-wide">KAI Generator</span>
            </button>
          </nav>

          <div className="pt-4 border-t border-white/5">
            <div className="p-4 rounded-xl bg-surface-container/30 border border-white/5 space-y-2">
              <p className="text-xs font-semibold text-primary tracking-wider uppercase">Environment Status</p>
              <div className="text-xs text-on-surface-variant/80 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Planetary Engine Active
              </div>
            </div>
          </div>
        </div>

        {/* Footer Area */}
        <div className="pt-4 border-t border-white/5 space-y-4">
          <div className="flex items-center justify-between text-xs text-on-surface-variant/60">
            <span>Server Proxy</span>
            <span>Online</span>
          </div>
          <p className="text-[10px] text-on-surface-variant/40 leading-relaxed font-mono">
            PORT: 3000 • UTC COMPLIANT
          </p>
        </div>
      </div>
    </aside>
  );
};
