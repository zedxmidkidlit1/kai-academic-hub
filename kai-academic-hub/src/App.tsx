import { useState, useEffect } from "react";
import { Sidebar } from "./components/Sidebar";
import { BottomNav } from "./components/BottomNav";
import { AcademicHub } from "./components/AcademicHub";
import { KaiAssistant } from "./components/KaiAssistant";
import { DashboardView } from "./components/DashboardView";
import { FocusTask, ScheduleItem, GeneratedPortrait, BriefingState } from "./types";
import { motion, AnimatePresence } from "motion/react";
import { Menu, GraduationCap, X } from "lucide-react";

export default function App() {
  // Navigation active tab
  const [activeTab, setActiveTab] = useState<"dashboard" | "hub" | "ai">("dashboard");

  // Hamburger drawer configuration status
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  // Focus Tasks data pool
  const [tasks, setTasks] = useState<FocusTask[]>([
    {
      id: "focus-1",
      title: "Literature Essay Draft",
      dueDate: "Tomorrow",
      completed: false,
      category: "Writing",
    },
    {
      id: "focus-2",
      title: "Lab Report Analysis",
      dueDate: "Due Friday",
      completed: false,
      category: "Science",
    },
  ]);

  // Timetable Schedule lectures
  const [schedules, setSchedules] = useState<ScheduleItem[]>([
    {
      id: "lect-1",
      time: "09:00 AM",
      ampm: "AM",
      title: "Advanced Algorithms",
      location: "Room 302, Tech Wing",
      active: true,
    },
    {
      id: "lect-2",
      time: "11:30 AM",
      ampm: "AM",
      title: "Machine Learning Ethics",
      location: "Seminar Room B",
      active: false,
    },
  ]);

  // Art portraits list
  const [portraits, setPortraits] = useState<GeneratedPortrait[]>([
    {
      id: "port-1",
      title: "Ethereal Motion Portrait",
      prompt: "Create an ethereal motion portrait. Subject in white, blurred silhouettes, moody sage-to-gray gradient background. Make it feel liquid and intelligent.",
      description: "Image of a man in motion wearing white, with blurred silhouettes and a moody white-to-gray gradient background.",
      style: "Grino.AI Engine",
      colors: ["#101413", "#bacbbe", "#243229", "#3f4c42"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBY3M4fNM004ENN8YgxFdCuG9KIKBkEP8YdGxuGM60pMt9pPdKPLUWKrjiOKOJMxcuceHnDu0iQqbH2pPJMzqLyoK6yFPOcJhW_EKSazm8Lo6c5HC_coYS7fivZOW4fIgn3eQK2G04rv_zs4rqwpa_nRJOCXHdlyXKMgADXYlK5hRPU7Uo4hA4q5juWbhsR6D6dH3YrObCkMh6zdW-w_oxb01gtib8ygZrWnNqhOqJP9Z_84LJkb3J0rWtnDkESDxbud04vRfPO4Jk",
      timestamp: "06-15 21:34",
    },
  ]);

  // KAI Briefings
  const [briefing, setBriefing] = useState<BriefingState>({
    text: "You have 2 classes and 1 pending deadline. KAI has prepared study notes for your Advanced Physics lecture.",
    suggestion: "Maintain steady breathing cycles before class.",
    loading: false,
  });

  // Load state from local storage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem("kai_tasks");
    const savedSchedules = localStorage.getItem("kai_schedules");
    const savedPortraits = localStorage.getItem("kai_portraits");

    if (savedTasks) setTasks(JSON.parse(savedTasks));
    if (savedSchedules) setSchedules(JSON.parse(savedSchedules));
    if (savedPortraits) setPortraits(JSON.parse(savedPortraits));
  }, []);

  // Save changes to local storage
  const saveTasks = (newTasks: FocusTask[]) => {
    setTasks(newTasks);
    localStorage.setItem("kai_tasks", JSON.stringify(newTasks));
  };

  const saveSchedules = (newSchedules: ScheduleItem[]) => {
    setSchedules(newSchedules);
    localStorage.setItem("kai_schedules", JSON.stringify(newSchedules));
  };

  const savePortraits = (newPortraits: GeneratedPortrait[]) => {
    setPortraits(newPortraits);
    localStorage.setItem("kai_portraits", JSON.stringify(newPortraits));
  };

  // Focus Task triggers
  const handleToggleTask = (id: string) => {
    const updated = tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
    saveTasks(updated);
  };

  const handleAddTask = (title: string, dueDate: string, category: string) => {
    const newTask: FocusTask = {
      id: `focus-${Date.now()}`,
      title,
      dueDate,
      completed: false,
      category: category as any,
    };
    saveTasks([...tasks, newTask]);
  };

  const handleDeleteTask = (id: string) => {
    saveTasks(tasks.filter((t) => t.id !== id));
  };

  // Schedule triggers
  const handleAddSchedule = (title: string, time: string, location: string) => {
    const next: ScheduleItem = {
      id: `lect-${Date.now()}`,
      time,
      ampm: time.toLowerCase().includes("pm") ? "PM" : "AM",
      title,
      location,
      active: false,
    };
    saveSchedules([...schedules, next]);
  };

  const handleRemoveSchedule = (id: string) => {
    saveSchedules(schedules.filter((s) => s.id !== id));
  };

  // Generated portrait creators
  const handleGeneratePortrait = (
    prompt: string,
    title?: string,
    desc?: string,
    style?: string,
    colorList?: string[],
    selectedImg?: string
  ) => {
    const newPortrait: GeneratedPortrait = {
      id: `port-${Date.now()}`,
      title: title || "Atmospheric Composition",
      prompt,
      description: desc || "A desaturated fine-art motion portrait focused on fluid, continuous elements.",
      style: style || "Grino.AI Engine",
      colors: colorList || ["#101413", "#bacbbe", "#243229", "#3f4c42"],
      image: selectedImg || "https://lh3.googleusercontent.com/aida-public/AB6AXuBY3M4fNM004ENN8YgxFdCuG9KIKBkEP8YdGxuGM60pMt9pPdKPLUWKrjiOKOJMxcuceHnDu0iQqbH2pPJMzqLyoK6yFPOcJhW_EKSazm8Lo6c5HC_coYS7fivZOW4fIgn3eQK2G04rv_zs4rqwpa_nRJOCXHdlyXKMgADXYlK5hRPU7Uo4hA4q5juWbhsR6D6dH3YrObCkMh6zdW-w_oxb01gtib8ygZrWnNqhOqJP9Z_84LJkb3J0rWtnDkESDxbud04vRfPO4Jk",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    savePortraits([...portraits, newPortrait]);
  };

  const handleRemovePortrait = (id: string) => {
    savePortraits(portraits.filter((p) => p.id !== id));
  };

  // KAI active briefing trigger
  const fetchBriefing = async () => {
    setBriefing((prev) => ({ ...prev, loading: true }));
    try {
      const res = await fetch("/api/kai/briefing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tasks: tasks.filter((t) => !t.completed),
          currentClass: schedules.find((s) => s.active)?.title || "Advanced Physics",
        }),
      });
      const data = await res.json();
      setBriefing({
        text: data.briefing || "Your atmosphere is clear. Set focus goals to coordinate your academic day.",
        suggestion: data.suggestion || "Maintain standard fluid thought rhythms.",
        loading: false,
      });
    } catch (err) {
      setBriefing({
        text: "You have 2 pending classes and a lecture summary waiting for Advanced Physics.",
        suggestion: "Rest in negative space before analyzing.",
        loading: false,
      });
    }
  };

  return (
    <div className="bg-background text-on-background min-h-screen relative overflow-x-hidden selection:bg-primary/30">
      
      {/* Background Animated Mist Blobs to instantiate "Atmospheric Layers" */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-20%] w-[80vw] h-[80vw] rounded-full bg-primary/8 blur-[120px] animate-drift" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[70vw] h-[70vw] rounded-full bg-secondary-container/15 blur-[100px] animate-drift-reverse" />
        <div className="absolute top-[35%] left-[25%] w-[45vw] h-[45vw] rounded-full bg-surface-variant/20 blur-[90px] animate-drift" />
      </div>

      {/* Persistent Desktop Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Shared Header (Top App Bar) */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-background/60 backdrop-blur-3xl border-b border-white/[0.03]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center relative">
          
          <button
            onClick={() => setIsMenuOpen(true)}
            className="text-on-surface hover:text-primary transition-all duration-300 w-10 h-10 flex items-center justify-center rounded-full bg-white/[0.03] border border-white/5 active:scale-95"
            title="System Sync Menu"
          >
            <Menu size={20} />
          </button>

          <h1
            onClick={() => setActiveTab("dashboard")}
            className="font-display font-bold text-display-lg-mobile tracking-tighter text-on-surface cursor-pointer hover:text-primary transition-colors absolute left-1/2 -translate-x-1/2 select-none"
          >
            KAI
          </h1>

          <div
            onClick={() => alert("Alex Astro's Academic Environment synced with node cloud run.")}
            className="w-10 h-10 rounded-full border border-white/10 overflow-hidden bg-surface-container shadow-[0_0_15px_rgba(186,203,190,0.15)] cursor-pointer hover:scale-105 transition-transform"
          >
            <img
              alt="UserProfile Avatar grayscale soft"
              className="w-full h-full object-cover grayscale opacity-80"
              referrerPolicy="no-referrer"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-Bj8r6tJqAJ1-zlVUcI4XZRw_cSG4NkisA2XiE16xG2XlJBOtHqazWEoxedvGGTRI0NYcv6RkhM54hpedARGjB-ec8uy4Fd0Sr2DraVhHT3fcrtuAueKO4Yfflds9IGXFPa8pUXG-ODpxb3qtHX7zPyDZKbhhgqU86OaASuFnj-YN5YnkZ9zaCbYPwP7mtiXnVu_ybHQrITP12R9viy6Kj7UkAz_ZQDWx3SEim-48yIADGHhYcB1GaI1LBapH-6HnphbjLuboVzY"
            />
          </div>
        </div>
      </header>

      {/* Main Canvas Area */}
      <main className="pt-24 pb-32 lg:pl-[310px] px-6 max-w-7xl mx-auto min-h-screen relative z-10">
        <AnimatePresence mode="wait">
          {activeTab === "dashboard" && (
            <DashboardView
              key="dashboard"
              tasks={tasks}
              onToggleTask={handleToggleTask}
              onAddTask={handleAddTask}
              onDeleteTask={handleDeleteTask}
              briefing={briefing}
              onFetchBriefing={fetchBriefing}
            />
          )}

          {activeTab === "hub" && (
            <AcademicHub
              key="hub"
              schedules={schedules}
              onAddSchedule={handleAddSchedule}
              onRemoveSchedule={handleRemoveSchedule}
            />
          )}

          {activeTab === "ai" && (
            <KaiAssistant
              key="ai"
              portraits={portraits}
              onGenerateNewPortrait={handleGeneratePortrait}
              onRemovePortrait={handleRemovePortrait}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Persistent Mobile Bottom Navigation dock */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Left Drawer Menu Popover Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-md z-50"
            onClick={() => setIsMenuOpen(false)}
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="absolute left-0 top-0 bottom-0 w-80 bg-surface-container-low/95 border-r border-white/5 p-8 flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-8">
                <div className="flex justify-between items-center pb-4 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <GraduationCap size={20} className="text-primary" />
                    <span className="font-display font-semibold text-on-surface text-lg">System Sync Drawer</span>
                  </div>
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-on-surface-variant hover:text-white"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="space-y-4">
                  <p className="text-xs uppercase text-primary tracking-widest font-semibold">Active Sync Nodes</p>
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex justify-between items-center">
                      <span className="text-xs">University Timetable</span>
                      <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded">ONLINE</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex justify-between items-center">
                      <span className="text-xs">Research Labs Index</span>
                      <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded">ONLINE</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex justify-between items-center">
                      <span className="text-xs">Google GenAI SDK Proxy</span>
                      <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded">ONLINE</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-xs uppercase text-primary tracking-widest font-semibold">Workspace Configuration</p>
                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/25 space-y-2 text-xs">
                    <p className="font-semibold text-primary">Gemini API status</p>
                    <p className="text-on-surface-variant/80 leading-relaxed text-[11px]">
                      KAI is fully connected to the server-side proxy route. When prompts are sent, Gemini interprets course requirements in real-time.
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-center pt-4 border-t border-white/5">
                <p className="text-xs text-on-surface-variant/50">KAI Academic Hub © 2026</p>
                <p className="text-[10px] text-on-surface-variant/30 font-mono mt-1">v2.5.0 • COLD START PASSED</p>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
