import React, { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, RefreshCw, ArrowRight, MoreHorizontal, CheckCircle, FileText, FlaskConical, CheckSquare, X } from "lucide-react";
import { FocusTask, BriefingState } from "../types";

interface DashboardViewProps {
  tasks: FocusTask[];
  onToggleTask: (id: string) => void;
  onAddTask: (title: string, dueDate: string, category: string) => void;
  onDeleteTask: (id: string) => void;
  briefing: BriefingState;
  onFetchBriefing: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  tasks,
  onToggleTask,
  onAddTask,
  onDeleteTask,
  briefing,
  onFetchBriefing,
}) => {
  const [newTitle, setNewTitle] = useState("");
  const [newDueDate, setNewDueDate] = useState("Tomorrow");
  const [newCategory, setNewCategory] = useState<"Writing" | "Science" | "Math" | "Art" | "General">("General");
  const [taskNoteModal, setTaskNoteModal] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddTask(newTitle, newDueDate, newCategory);
    setNewTitle("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className="space-y-8"
    >
      {/* Greetings section */}
      <section className="space-y-2">
        <p className="text-label-sm text-xs text-primary/80 uppercase tracking-widest">Workspace</p>
        <h2 className="text-display-lg-mobile md:text-headline-md font-bold text-on-background leading-none">
          Good morning, <br />
          <span className="text-primary/70 font-display">Alex.</span>
        </h2>
      </section>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Daily briefing glass card (Span 8) */}
        <div className="md:col-span-8 foggy-glass rounded-3xl p-6 md:p-8 flex flex-col justify-end relative overflow-hidden min-h-[300px]">
          <img
            alt="Foggy frosted screen"
            className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-30 z-0 transition-transform duration-1000"
            referrerPolicy="no-referrer"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9PxkpKEchTFQRUQ-XkVtHQGokJo_gaO2oOag0JkpiWZYc_61czWL7QHUc7SXYEzi5V6lCrSKuXdItLwg_G43peKfOcOiQOoeDOe9Oazf8xgC9kT7rmqHas_JHo-U1kZ0vDqdnKtOvK-xfcOXtspbrgDa-0dU6zOsTE5mQpLBczCTjOGoehd7k9Tx17YnsJM9PKPtNb15AXaoGVg4fGOn-ozSvS2VgOCt-2zTqNiFLSUlSdrwCitpcLN4ffuT2rfXHuMjeJreRluE"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent z-10" />

          <div className="relative z-20 space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <Sparkles size={14} className="text-primary animate-pulse" />
                <span className="font-label-sm text-[10px] tracking-widest text-primary font-semibold uppercase">
                  KAI Briefing
                </span>
              </div>

              {/* Live trigger to recalculate brief with Gemini */}
              <button
                onClick={onFetchBriefing}
                title="Refresh Brief"
                className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 text-on-surface-variant hover:text-white transition-all"
              >
                <RefreshCw size={14} />
              </button>
            </div>

            {briefing.loading ? (
              <div className="py-4 space-y-2 animate-pulse">
                <div className="h-4 bg-white/10 rounded w-3/4" />
                <div className="h-4 bg-white/10 rounded w-1/2" />
              </div>
            ) : (
              <>
                <h3 className="text-headline-md font-bold text-on-background">Your day is relatively light.</h3>
                <p className="text-body-md text-on-surface-variant/90 max-w-lg leading-relaxed">
                  {briefing.text}
                </p>
              </>
            )}

            <button
              onClick={() => {
                setTaskNoteModal(briefing.text);
              }}
              className="mt-2 px-5 py-2.5 foggy-glass-strong rounded-full font-label-sm text-xs text-on-background hover:bg-white/10 transition-all duration-300 inline-flex items-center space-x-2 w-max border border-white/5"
            >
              <span>Review briefing notes</span>
              <ArrowRight size={12} className="text-primary" />
            </button>
          </div>
        </div>

        {/* Next Class Small Card (Span 4) */}
        <div className="md:col-span-4 foggy-glass rounded-3xl p-6 md:p-8 flex flex-col justify-between space-y-6 relative overflow-hidden min-h-[300px]">
          <div className="absolute top-0 right-0 w-36 h-36 bg-primary/10 rounded-full blur-3xl -mr-12 -mt-12 pointer-events-none" />

          <div>
            <span className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest block mb-2 font-semibold">
              Next Lecture
            </span>
            <h4 className="text-headline-md font-bold text-on-background mb-1">Advanced Physics</h4>
            <p className="text-body-md text-on-surface-variant/80 font-mono text-xs">10:30 AM • Room 304</p>
          </div>

          <div className="flex items-center justify-between">
            {/* Grayscale moody student/professor thumbnails */}
            <div className="flex -space-x-3">
              <div className="w-9 h-9 rounded-full border-2 border-background bg-surface-container overflow-hidden shadow">
                <img
                  className="w-full h-full object-cover mix-blend-luminosity opacity-70"
                  alt="Professor profile"
                  referrerPolicy="no-referrer"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1YXkw5PHuSFFhaxaHRuXEnFYdGzlDS5j06ijbOkwmLErK11EJONCs1MZIEIQxEzLdQ87zrdrdPQQ8JgGb39TlE1Rmh1o2VsbJm7FGk6z2ly6P6xDvPWzgIY8LU-M8uq00hgQ7VUbEHjfyPYOR8OMEeoY3yisygDfTd8VqKcD6kARdxVRhSlu5wMSvk8wfaNCqkUau1Z8hTc41ZdziQk0CgJ5s9XsX35SDOTAikmOVJwi9HubKxb_zlIR7JUQ2QqSUrKeooAejXPA"
                />
              </div>
              <div className="w-9 h-9 rounded-full border-2 border-background bg-surface-container overflow-hidden shadow">
                <img
                  className="w-full h-full object-cover mix-blend-luminosity opacity-70"
                  alt="Assistant profile"
                  referrerPolicy="no-referrer"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZR6svXZRX18Ol6Z22CJ3XZ-xB9Lb0O7l7RIqPPMlLxqyD834jWuu1Dj1ugPoohkiLLtdsfUQXx5ZZIqppruGux8_iUqynbA2Qb01KfktT3sj88wGYfPgMrcx_K6WW8--VSlIrYpiuwlqd_9B_sjBAJ6_IsYXftveCJmXDEKY76NyNbutIG5x-R5MXcP1YgWOpUOUX7EWEmLeI-iKnp2v39wAu1DBP5WCtKS60Y0_Vr77z3otuBO0PUwWwh8DCGvKaI4-DkCV4hmM"
                />
              </div>
            </div>

            <span className="font-label-sm text-[10px] text-primary px-3.5 py-1.5 foggy-glass rounded-full border border-primary/20 bg-primary/5 uppercase tracking-wider font-semibold">
              In 45m
            </span>
          </div>
        </div>

        {/* Priority Focus list area */}
        <div className="md:col-span-12 foggy-glass rounded-3xl p-6 md:p-8 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h4 className="text-headline-md font-bold text-on-background">Active Focus</h4>
              <p className="text-xs text-on-surface-variant/70 mt-1">Checked items archive immediately</p>
            </div>
            <MoreHorizontal size={20} className="text-on-surface-variant opacity-70" />
          </div>

          {/* Core Interactive list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tasks.map((task) => (
              <div
                key={task.id}
                onClick={() => onToggleTask(task.id)}
                className={`flex items-center justify-between p-4 rounded-2xl cursor-pointer border transition-all duration-300 group ${
                  task.completed
                    ? "bg-white/[0.01] border-white/5 opacity-40"
                    : "bg-white/[0.02] border-white/5 hover:border-primary/20 hover:bg-white/[0.03]"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      task.completed
                        ? "bg-primary/20 text-primary border border-primary/30"
                        : "bg-white/5 border border-white/5 text-on-surface-variant group-hover:scale-105"
                    }`}
                  >
                    {task.completed ? (
                      <CheckCircle size={16} />
                    ) : task.category === "Writing" ? (
                      <FileText size={16} />
                    ) : task.category === "Science" ? (
                      <FlaskConical size={16} />
                    ) : (
                      <CheckSquare size={16} />
                    )}
                  </div>

                  <div>
                    <h5 className={`text-body-md font-semibold ${task.completed ? "line-through text-on-surface-variant/70" : "text-on-surface"}`}>
                      {task.title}
                    </h5>
                    <p className="text-xs text-on-surface-variant/75 font-mono">{task.dueDate} • {task.category}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {!task.completed && (
                    <div className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_10px_rgba(186,203,190,0.8)]" />
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteTask(task.id);
                    }}
                    className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 text-on-surface-variant/60 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Delete Focus Task"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Focus Task Addition Form */}
          <form onSubmit={handleSubmit} className="pt-4 border-t border-white/5 space-y-4">
            <p className="text-xs font-semibold text-primary uppercase tracking-wider">Queue Focus Priority</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                required
                placeholder="Ex. Draft bibliography or Compile physics vectors..."
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="flex-1 bg-background border border-white/5 rounded-xl px-4 py-3 placeholder-white/20 text-sm outline-none focus:border-primary/50 transition-colors text-on-surface"
              />
              <div className="flex gap-2">
                <select
                  value={newDueDate}
                  onChange={(e) => setNewDueDate(e.target.value)}
                  className="bg-background border border-white/5 rounded-xl px-3 py-3 text-sm text-on-surface outline-none"
                >
                  <option value="Today">Today</option>
                  <option value="Tomorrow">Tomorrow</option>
                  <option value="Due Friday">Due Friday</option>
                  <option value="Next Week">Next Week</option>
                </select>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as any)}
                  className="bg-background border border-white/5 rounded-xl px-3 py-3 text-sm text-on-surface outline-none"
                >
                  <option value="General">General</option>
                  <option value="Writing">Writing</option>
                  <option value="Science">Science</option>
                  <option value="Math">Math</option>
                  <option value="Art">Art</option>
                </select>
                <button
                  type="submit"
                  className="bg-white text-background font-semibold px-6 rounded-xl text-xs uppercase tracking-wider hover:bg-primary transition-colors cursor-pointer shrink-0"
                >
                  Queue
                </button>
              </div>
            </div>
          </form>

        </div>
      </div>

      {/* Task Note Overlay */}
      {taskNoteModal && (
        <div className="fixed inset-0 bg-background/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container-low/95 border border-primary/20 p-6 md:p-8 rounded-3xl w-full max-w-md shadow-2xl relative">
            <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-4">
              <h4 className="font-display font-semibold text-primary text-xl">KAI Daily Sync briefing</h4>
              <button
                onClick={() => setTaskNoteModal(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:text-white hover:bg-white/10 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
            <p className="text-body-md text-on-surface leading-relaxed mb-6">
              {taskNoteModal}
            </p>
            <div className="flex justify-end pt-4 border-t border-white/5">
              <button
                onClick={() => setTaskNoteModal(null)}
                className="bg-primary text-background font-semibold px-6 py-2 rounded-full text-xs uppercase tracking-wider hover:opacity-90"
              >
                Understand
              </button>
            </div>
          </div>
        </div>
      )}

    </motion.div>
  );
};
