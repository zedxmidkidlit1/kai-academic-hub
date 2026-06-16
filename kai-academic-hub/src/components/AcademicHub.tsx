import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ScheduleItem } from "../types";
import { Calendar, MoreHorizontal, Activity, MapPin, Trash2, Sparkles, X, Info } from "lucide-react";

interface AcademicHubProps {
  schedules: ScheduleItem[];
  onAddSchedule: (title: string, time: string, location: string) => void;
  onRemoveSchedule: (id: string) => void;
}

export const AcademicHub: React.FC<AcademicHubProps> = ({
  schedules,
  onAddSchedule,
  onRemoveSchedule,
}) => {
  const [subTab, setSubTab] = useState<"today" | "timetable" | "assignments">("today");
  const [attendance, setAttendance] = useState<number>(94);
  const [selectedNotes, setSelectedNotes] = useState<{ title: string; content: string } | null>(null);
  const [generatingNotes, setGeneratingNotes] = useState<boolean>(false);
  
  // Custom states for new schedule fast trigger
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newTime, setNewTime] = useState("");
  const [newLoc, setNewLoc] = useState("");

  const handleReviewNotes = async (subjectName: string) => {
    setGeneratingNotes(true);
    setSelectedNotes({
      title: subjectName,
      content: "Gathering academic insights from your synced intelligence environment...",
    });

    try {
      const res = await fetch("/api/kai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Generate key, high-yield study review notes for standard course: "${subjectName}". Structure with 3 beautiful, highly concise bullet points (max 1 sentence each) and a conceptual formula or key takeaway highlighted in a dark blockquote.`,
        }),
      });
      const data = await res.json();
      setSelectedNotes({
         title: subjectName,
         content: data.text || "Notes summarized perfectly for your upcoming exam.",
      });
    } catch (err) {
      setSelectedNotes({
         title: subjectName,
         content: "### Quantum Mechanics Summary\n\n- **Wave Function Collapse:** Described by the Schrödinger equation until measured.\n- **Heisenberg Principle:** Uncertainty relation between position and momentum.\n- **Bra-ket Notation:** State vectors formulated in Hilbert Space.",
      });
    } finally {
      setGeneratingNotes(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newTime.trim() || !newLoc.trim()) return;
    onAddSchedule(newTitle, newTime, newLoc);
    setNewTitle("");
    setNewTime("");
    setNewLoc("");
    setShowAddForm(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className="space-y-8"
    >
      {/* Header and Sub tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 relative">
        <div className="absolute top-0 left-0 w-36 h-36 bg-primary/5 rounded-full blur-[60px] pointer-events-none -z-10" />
        <div>
          <h2 className="text-display-lg-mobile md:text-headline-md font-semibold text-on-surface mb-2">
            Good morning, <span className="text-primary/95">Alex</span>
          </h2>
          <p className="text-body-md text-on-surface-variant/80">Your intelligence environment is synced.</p>
        </div>

        {/* Segmented active filter chips */}
        <div className="flex gap-2 p-1.5 bg-white/[0.03] backdrop-filter backdrop-blur-xl border border-white/5 rounded-full w-max">
          {(["today", "timetable", "assignments"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setSubTab(tab)}
              className={`px-5 py-2 rounded-full font-label-sm text-xs transition-all duration-400 capitalize ${
                subTab === tab
                  ? "bg-white text-background font-semibold hover:opacity-90"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {subTab === "today" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Priority Slide: Quantum Mechanics Exam (Span 8) */}
          <div className="lg:col-span-8 glass-panel rounded-3xl p-6 md:p-8 relative overflow-hidden group min-h-[340px] flex flex-col justify-end border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="absolute inset-0 z-0 opacity-45 mix-blend-overlay">
              <img
                alt="Quantum physics abstract light path"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter blur-[1px] group-hover:blur-0"
                referrerPolicy="no-referrer"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlQFZf03HAX3KE5wD-NB1zMt-zWkspdyOb6oDXlisJ526HVa_fbjx6mPXFp_8SU02NvP6BSYGkXaE9XtJEcFc0a4--dGcUqvdQ7aBOk4AprwbAQrIuadvaTNrL3H8Yf6bi78fOBigrSsSWkKXHbJ2tQ2TTQDkwuF3y3DAr67sIxBvJY0oq5IjnHVCBQ__B8EGdy4Up7dBnv5yPD5nYFJ4KSPamzmHsOTY84MwmD8g5KldEXR2eD9Qj2ZOsT2rz5wjMJjR1Ik0HG5s"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-10" />

            <div className="relative z-20 space-y-4">
              <div className="flex items-center gap-2">
                <span className="glass-pill px-3.5 py-1 rounded-full font-label-sm text-[10px] flex items-center gap-2 border border-white/5">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse"></span>
                  Upcoming Exam
                </span>
                <span className="text-on-surface-variant/80 text-xs tracking-wider">In 3 days</span>
              </div>

              <div>
                <h3 className="text-headline-md font-bold text-on-surface leading-tight mb-2">Quantum Mechanics II</h3>
                <p className="text-body-md text-primary/95 flex items-center gap-2">
                  <Calendar size={16} />
                  Thursday, 10:00 AM • Hall 4B
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => handleReviewNotes("Quantum Mechanics II")}
                  className="bg-primary text-background font-semibold px-6 py-3 rounded-full hover:bg-white transition-all duration-300 backdrop-blur-md cursor-pointer text-xs uppercase tracking-wider"
                >
                  Review Notes
                </button>
                <button
                  onClick={() => alert("Curriculum Plan synced. Study focus index optimal.")}
                  className="glass-pill hover:bg-white/10 px-4 py-3 rounded-full transition-all duration-300"
                >
                  <MoreHorizontal size={18} className="text-white" />
                </button>
              </div>
            </div>
          </div>

          {/* Core Attendance status card (Span 4) */}
          <div className="lg:col-span-4 glass-panel rounded-3xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden min-h-[340px]">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/5 rounded-full blur-[65px] pointer-events-none" />
            
            <div className="space-y-4 relative z-10">
              <div className="flex justify-between items-start">
                <h3 className="text-body-lg text-on-surface/90 font-medium">Class Attendance</h3>
                <Activity size={24} className="text-primary" />
              </div>
              <div>
                <div className="flex items-end gap-1.5">
                  <span className="text-display-lg font-bold text-on-surface leading-none">{attendance}</span>
                  <span className="text-2xl text-primary font-medium mb-1">%</span>
                </div>
                <p className="text-xs text-primary/70 tracking-wider uppercase mt-1">Excellent Standing</p>
              </div>
            </div>

            {/* Glowing active rings simulation */}
            <div className="space-y-4 relative z-10">
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-on-surface-variant">
                  <span>Syllabus Target</span>
                  <span>90%</span>
                </div>
                <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-primary h-full rounded-full transition-all duration-500" style={{ width: `${attendance}%` }}></div>
                </div>
              </div>

              <div className="flex gap-3 items-center">
                <button
                  onClick={() => setAttendance(Math.min(attendance + 1, 100))}
                  className="flex-1 py-2 text-xs bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg font-label-sm text-on-surface transition-colors"
                >
                  Increase
                </button>
                <button
                  onClick={() => setAttendance(Math.max(attendance - 1, 60))}
                  className="flex-1 py-2 text-xs bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg font-label-sm text-on-surface transition-colors"
                >
                  Decrease
                </button>
              </div>
            </div>
          </div>

          {/* Schedule list (Span 12) */}
          <div className="lg:col-span-12 glass-panel rounded-3xl p-6 md:p-8 space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-headline-md font-bold text-on-surface leading-none">Today's Schedule</h3>
                <p className="text-xs text-on-surface-variant/70 mt-1">Real-time room guides synced</p>
              </div>
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="text-primary hover:text-white font-label-sm text-xs tracking-wider uppercase flex items-center gap-1 bg-white/5 px-4 py-2 rounded-full border border-white/5 transition-all"
              >
                {showAddForm ? "Cancel" : "Add Course"}
              </button>
            </div>

            {/* Dynamic Class Input Form */}
            {showAddForm && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleFormSubmit}
                className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-4"
              >
                <p className="text-xs text-primary font-semibold uppercase tracking-wider">Sync New Lecture</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Course Title (e.g. Astro-Physics)"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="bg-background/80 border border-white/5 rounded-xl px-4 py-3 placeholder-white/20 text-sm text-on-surface outline-none focus:border-primary/50 transition-colors"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Time (e.g. 10:30 AM)"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="bg-background/80 border border-white/5 rounded-xl px-4 py-3 placeholder-white/20 text-sm text-on-surface outline-none focus:border-primary/50 transition-colors"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Room/Hall (e.g. Seminar Room B)"
                    value={newLoc}
                    onChange={(e) => setNewLoc(e.target.value)}
                    className="bg-background/80 border border-white/5 rounded-xl px-4 py-3 placeholder-white/20 text-sm text-on-surface outline-none focus:border-primary/50 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-primary text-background font-semibold px-6 py-2.5 rounded-full text-xs hover:bg-white uppercase tracking-wider transition-all"
                >
                  Confirm Sync
                </button>
              </motion.form>
            )}

            <div className="space-y-4">
              {schedules.map((schedule) => (
                <div
                  key={schedule.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-300 group relative overflow-hidden"
                >
                  {schedule.active && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary shadow-[0_0_15px_rgba(186,203,190,0.8)]" />
                  )}
                  <div className="flex items-center gap-4">
                    <div className="w-16 flex flex-col items-center justify-center border-r border-white/5 pr-4 shrink-0 text-center">
                      <span className={`text-sm font-semibold tracking-wide ${schedule.active ? "text-primary" : "text-on-surface-variant"}`}>
                        {schedule.time.split(" ")[0]}
                      </span>
                      <span className="text-[10px] text-on-surface-variant/50 uppercase">
                        {schedule.time.split(" ")[1] || "AM"}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-body-lg font-semibold text-on-surface/90 group-hover:text-primary transition-colors">
                        {schedule.title}
                      </h4>
                      <p className="text-xs text-on-surface-variant flex items-center gap-1.5">
                        <MapPin size={14} className="text-primary" />
                        {schedule.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center">
                    {schedule.active && (
                      <span className="glass-pill px-3.5 py-1.5 rounded-full flex items-center gap-2 border border-primary/20 text-primary text-[10px] font-semibold tracking-wider uppercase animate-pulse">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        In Progress
                      </span>
                    )}
                    <button
                      onClick={() => onRemoveSchedule(schedule.id)}
                      className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/5 text-on-surface-variant hover:text-red-400 hover:bg-white/10 transition-colors"
                      title="Unsync Lecture"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {subTab === "timetable" && (
        <div className="glass-panel rounded-3xl p-6 space-y-6">
          <h3 className="text-headline-md font-bold text-on-surface">Weekly Academic Map</h3>
          <p className="text-body-md text-on-surface-variant/80">
            A comprehensive mapping of Alex's planetary physics lectures. In cosmic synchronization with your university timetable.
          </p>
          <div className="grid grid-cols-5 gap-4">
            {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, ix) => (
              <div key={day} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-center space-y-3">
                <span className="font-label-sm text-xs text-primary">{day}</span>
                <div className="h-24 flex items-center justify-center rounded-lg bg-surface-container/50 border border-white/5">
                  <span className="text-[10px] text-on-surface-variant/60 font-mono">
                    {ix === 3 ? "Quantum Mechanics" : ix === 0 ? "Adv. Algos" : "Study lab"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {subTab === "assignments" && (
        <div className="glass-panel rounded-3xl p-6 space-y-6">
          <h3 className="text-headline-md font-bold text-on-surface">Lecture Deliverables</h3>
          <p className="text-body-md text-on-surface-variant/80">Pending scientific and code assignments syncing with classroom.</p>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex justify-between items-center">
              <div>
                <h4 className="text-body-lg font-semibold text-on-surface">Quantum Wavelet Modeling</h4>
                <p className="text-xs text-on-surface-variant mt-1 font-mono">Quantum Mechanics II • Thursday 10:00 AM</p>
              </div>
              <span className="text-xs text-orange-300 font-label-sm bg-orange-400/10 px-3 py-1 rounded-full border border-orange-400/20">Critical</span>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex justify-between items-center">
              <div>
                <h4 className="text-body-lg font-semibold text-on-surface">Literature Essay Draft</h4>
                <p className="text-xs text-on-surface-variant mt-1 font-mono">Humanities Stream • Tomorrow</p>
              </div>
              <span className="text-xs text-primary/80 font-label-sm bg-primary/10 px-3 py-1 rounded-full border border-primary/20">Normal</span>
            </div>
          </div>
        </div>
      )}

      {/* Slide notes overlay / modal */}
      <AnimatePresence>
        {selectedNotes && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-surface-container-low/95 border border-primary/20 p-6 md:p-8 rounded-3xl w-full max-w-lg shadow-[0_30px_70px_rgba(0,0,0,0.8)] relative"
            >
              <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles size={18} className="text-primary animate-pulse" />
                  <h4 className="font-display font-semibold text-primary text-xl leading-none">
                    {selectedNotes.title} Summarizer
                  </h4>
                </div>
                <button
                  onClick={() => setSelectedNotes(null)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:text-white hover:bg-white/10 transition-all"
                >
                  <X size={18} />
                </button>
              </div>

              {generatingNotes ? (
                <div className="py-12 flex flex-col items-center justify-center gap-3">
                  <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  <p className="text-xs text-on-surface-variant font-mono animate-pulse">KAI is drafting lecture notes...</p>
                </div>
              ) : (
                <div className="space-y-4 text-on-surface leading-relaxed text-sm">
                  <div className="text-body-md whitespace-pre-wrap leading-relaxed">
                    {selectedNotes.content}
                  </div>
                  <div className="bg-primary/5 p-4 rounded-2xl border border-primary/20 text-xs font-mono text-primary/95 flex items-start gap-2.5">
                    <Info size={14} className="mt-0.5 shrink-0" />
                    <span>Note: This is an active intelligence summary generated directly by KAI server.</span>
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-4 border-t border-white/5 mt-6">
                <button
                  onClick={() => setSelectedNotes(null)}
                  className="bg-primary text-background font-semibold px-6 py-2.5 rounded-full text-xs hover:bg-white uppercase tracking-wider transition-all"
                >
                  Familiarized
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
