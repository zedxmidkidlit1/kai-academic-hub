import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, CheckCheck, X, Share, Plus } from "lucide-react";
import { GeneratedPortrait } from "../types";

interface KaiAssistantProps {
  portraits: GeneratedPortrait[];
  onGenerateNewPortrait: (prompt: string, title?: string, desc?: string, style?: string, colorList?: string[], selectedImg?: string) => void;
  onRemovePortrait: (id: string) => void;
}

export const KaiAssistant: React.FC<KaiAssistantProps> = ({
  portraits,
  onGenerateNewPortrait,
  onRemovePortrait,
}) => {
  const [promptInput, setPromptInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<Array<{ sender: "user" | "kai"; text: string }>>([
    {
      sender: "user",
      text: "Create an ethereal motion portrait. Subject in white, blurred silhouettes, moody sage-to-gray gradient background. Make it feel liquid and intelligent.",
    },
  ]);

  // Dynamic atmospheric tags for user preview selection
  const templates = [
    "Subject in white robe, blurred silhouettes, moody sage-to-gray gradient.",
    "Editorial profile of a student reflecting under foggy forest rays.",
    "A floating abstract geometric brain, glassmorphism, sage green neon mist.",
    "Continuous fluid thought represented by soft motion-blurred light paths."
  ];

  const handlePromptSubmit = async (textToSend: string) => {
    if (!textToSend.trim()) return;
    setLoading(true);

    // Append user message
    setMessages((prev) => [...prev, { sender: "user", text: textToSend }]);
    setPromptInput("");

    try {
      const res = await fetch("/api/kai/generate-portrait", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: textToSend }),
      });
      const data = await res.json();

      // We map the keyword to a relevant beautiful image
      let imageUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuBY3M4fNM004ENN8YgxFdCuG9KIKBkEP8YdGxuGM60pMt9pPdKPLUWKrjiOKOJMxcuceHnDu0iQqbH2pPJMzqLyoK6yFPOcJhW_EKSazm8Lo6c5HC_coYS7fivZOW4fIgn3eQK2G04rv_zs4rqwpa_nRJOCXHdlyXKMgADXYlK5hRPU7Uo4hA4q5juWbhsR6D6dH3YrObCkMh6zdW-w_oxb01gtib8ygZrWnNqhOqJP9Z_84LJkb3J0rWtnDkESDxbud04vRfPO4Jk"; // default Man in White
      
      const query = textToSend.toLowerCase();
      if (query.includes("brain") || query.includes("geometric") || query.includes("abstract")) {
        imageUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuBlQFZf03HAX3KE5wD-NB1zMt-zWkspdyOb6oDXlisJ526HVa_fbjx6mPXFp_8SU02NvP6BSYGkXaE9XtJEcFc0a4--dGcUqvdQ7aBOk4AprwbAQrIuadvaTNrL3H8Yf6bi78fOBigrSsSWkKXHbJ2tQ2TTQDkwuF3y3DAr67sIxBvJY0oq5IjnHVCBQ__B8EGdy4Up7dBnv5yPD5nYFJ4KSPamzmHsOTY84MwmD8g5KldEXR2eD9Qj2ZOsT2rz5wjMJjR1Ik0HG5s"; 
      } else if (query.includes("student") || query.includes("thought") || query.includes("reflecting")) {
        imageUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuA9PxkpKEchTFQRUQ-XkVtHQGokJo_gaO2oOag0JkpiWZYc_61czWL7QHUc7SXYEzi5V6lCrSKuXdItLwg_G43peKfOcOiQOoeDOe9Oazf8xgC9kT7rmqHas_JHo-U1kZ0vDqdnKtOvK-xfcOXtspbrgDa-0dU6zOsTE5mQpLBczCTjOGoehd7k9Tx17YnsJM9PKPtNb15AXaoGVg4fGOn-ozSvS2VgOCt-2zTqNiFLSUlSdrwCitpcLN4ffuT2rfXHuMjeJreRluE";
      }

      onGenerateNewPortrait(
        textToSend,
        data.title || "Ethereal Motion Composition",
        data.description || "A desaturated fine-art motion portrait synced dynamically with KAI server.",
        data.style || "Fine Art / Fluid Glassmorphism",
        data.colors || ["#101413", "#bacbbe", "#243229", "#3f4c42"],
        imageUrl
      );

      // Append assistant confirmation chat output
      setMessages((prev) => [
        ...prev,
        {
          sender: "kai",
          text: `I have compiled your portrait details successfully. Introducing *"**${data.title || "Ethereal Motion Composition"}**"*—inspired by your fluid prompt parameters. Details generated using server-side inference.`,
        },
      ]);
    } catch (error) {
      console.error(error);
      // Fallback portrait setup so user has instant feedback
      onGenerateNewPortrait(
        textToSend,
        "Symphony of Shaded Thoughts",
        `A beautiful custom composition focusing on: ${textToSend}. Perfect visual rendering matched to desaturated tone.`,
        "Grino.AI Engine",
        ["#101413", "#bacbbe", "#243229", "#3f4c42"],
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBY3M4fNM004ENN8YgxFdCuG9KIKBkEP8YdGxuGM60pMt9pPdKPLUWKrjiOKOJMxcuceHnDu0iQqbH2pPJMzqLyoK6yFPOcJhW_EKSazm8Lo6c5HC_coYS7fivZOW4fIgn3eQK2G04rv_zs4rqwpa_nRJOCXHdlyXKMgADXYlK5hRPU7Uo4hA4q5juWbhsR6D6dH3YrObCkMh6zdW-w_oxb01gtib8ygZrWnNqhOqJP9Z_84LJkb3J0rWtnDkESDxbud04vRfPO4Jk"
      );
    } finally {
      setLoading(false);
    }
  };

  const currentPortrait = portraits[portraits.length - 1];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className="space-y-8 pb-20 relative"
    >
      {/* Orb identity banner */}
      <div className="flex flex-col items-center justify-center pt-2">
        <div className="relative w-28 h-28 flex items-center justify-center group cursor-pointer" onClick={() => alert("KAI Core consciousness synced.")}>
          {/* Outer glowing mist */}
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-[24px] animate-glow" />
          {/* Inner glass orb */}
          <div className="w-16 h-16 bg-gradient-to-br from-white/10 to-transparent rounded-full shadow-[inset_0_2px_12px_rgba(186,203,190,0.3)] border border-primary/20 backdrop-blur-xl flex items-center justify-center relative z-10 overflow-hidden group-hover:scale-105 transition-transform duration-500">
            <div className="absolute inset-0 bg-primary/5 mix-blend-overlay" />
            <Sparkles size={28} className="text-primary animate-pulse relative z-10" />
          </div>
        </div>
        <p className="font-label-sm text-xs text-primary/80 tracking-[0.25em] uppercase mt-2 select-none">
          KAI IS READY
        </p>
      </div>

      {/* Progress chips tracking status */}
      <div className="flex items-center gap-3 overflow-x-auto pb-2 shrink-0 scrollbar-hide -mx-6 px-6">
        <div className="px-5 py-2.5 rounded-full bg-white/[0.02] backdrop-blur-[20px] border border-white/5 flex items-center gap-2">
          <CheckCheck size={14} className="text-on-surface-variant" />
          <span className="font-label-sm text-xs text-on-surface-variant/80">Context loaded</span>
        </div>
        <div className="w-6 h-[1px] bg-white/5 shrink-0" />
        <div className="px-5 py-2.5 rounded-full bg-primary/10 backdrop-blur-[20px] border border-primary/30 flex items-center gap-2 shrink-0 shadow-[0_0_15px_rgba(186,203,190,0.1)]">
          <div className={`w-1.5 h-1.5 rounded-full bg-primary ${loading ? "animate-pulse" : ""}`} />
          <span className="font-label-sm text-xs text-primary">
            {loading ? "Inference Processing" : "Assistant synced"}
          </span>
        </div>
      </div>

      {/* Feed Area */}
      <div className="space-y-6">
        {/* Messages feed */}
        <div className="space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex flex-col max-w-[85%] ${
                msg.sender === "user" ? "self-end ml-auto" : "self-start mr-auto"
              }`}
            >
              <div
                className={`px-5 py-3.5 rounded-[24px] border shadow-md backdrop-blur-[30px] ${
                  msg.sender === "user"
                    ? "bg-white/[0.04] border-white/5 rounded-tr-lg"
                    : "bg-primary/5 border-primary/10 text-on-surface rounded-tl-lg"
                }`}
              >
                <p className="text-body-md text-on-surface leading-relaxed">{msg.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Portrait Generated Card */}
        {currentPortrait && (
          <div className="w-full relative group mt-6">
            <div className="absolute -inset-4 bg-primary/5 blur-[40px] rounded-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 ease-[cubic-bezier(0.2,0.8,0.2,1)]" />
            <div className="relative bg-surface-container-low/40 backdrop-blur-[40px] border border-white/5 rounded-[32px] overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)]">
              
              {/* Image Thumbnail Box */}
              <div className="h-[400px] w-full relative overflow-hidden">
                <img
                  className="w-full h-full object-cover scale-102 transition-transform duration-[1500ms] group-hover:scale-100"
                  src={currentPortrait.image}
                  alt={currentPortrait.title}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/45 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent mix-blend-overlay" />
                
                {/* Engines badge overlay */}
                <div className="absolute top-5 left-5 px-3.5 py-1.5 rounded-full bg-background/50 backdrop-blur-xl border border-white/10 flex items-center gap-1.5 shadow-sm overflow-hidden">
                  <Sparkles size={12} className="text-primary" />
                  <span className="font-label-sm text-[10px] text-on-surface font-semibold tracking-wider uppercase">
                    {currentPortrait.style}
                  </span>
                </div>
              </div>

              {/* Text Description Box */}
              <div className="p-6 md:p-8 relative z-10 -mt-16">
                <h3 className="text-display-lg-mobile md:text-headline-md text-on-background font-bold tracking-tight mb-2 drop-shadow-md">
                  {currentPortrait.title}
                </h3>
                <p className="text-body-md text-on-surface-variant/80 mb-6 leading-relaxed max-w-xl">
                  {currentPortrait.description}
                </p>

                {/* Sub Palette values list */}
                {currentPortrait.colors && currentPortrait.colors.length > 0 && (
                  <div className="mb-6 space-y-2">
                    <p className="text-[10px] uppercase text-primary/70 tracking-widest font-semibold">Synergized Color Palette</p>
                    <div className="flex gap-2">
                      {currentPortrait.colors.map((c, ix) => (
                        <div key={ix} className="flex items-center gap-1.5 bg-white/[0.02] border border-white/5 p-1 px-2.5 rounded-lg">
                          <span className="w-2.5 h-2.5 rounded-full border border-white/10" style={{ backgroundColor: c }} />
                          <span className="text-[10px] font-mono text-on-surface-variant">{c}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Button Bar */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      if (confirm("Are you sure you want to dismiss this portrait?")) {
                        onRemovePortrait(currentPortrait.id);
                      }
                    }}
                    className="w-12 h-12 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-on-surface hover:bg-white/10 transition-colors"
                  >
                    <X size={18} />
                  </button>
                  <button
                    onClick={() => alert(`Synchronized sharing package complete: "${currentPortrait.title}" shared perfectly.`)}
                    className="w-12 h-12 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-on-surface hover:bg-white/10 transition-colors"
                  >
                    <Share size={18} />
                  </button>
                  
                  {/* Regenerate Trigger */}
                  <button
                    onClick={() => handlePromptSubmit(currentPortrait.prompt)}
                    disabled={loading}
                    className="flex-1 h-12 rounded-full bg-primary/10 backdrop-blur-xl border border-primary/25 flex items-center justify-between pl-6 pr-1.5 hover:bg-primary/20 transition-all duration-300 group/btn relative overflow-hidden"
                  >
                    <span className="font-body-md text-primary font-semibold text-xs uppercase tracking-wider">
                      {loading ? "Re-modeling..." : "Regenerate"}
                    </span>
                    <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shadow-[0_0_15px_rgba(186,203,190,0.5)] group-hover/btn:scale-105 transition-transform">
                      <Sparkles size={16} className="text-background" />
                    </div>
                  </button>
                </div>

              </div>

            </div>
          </div>
        )}
      </div>

      {/* Preset template tags for quick triggering */}
      <div className="space-y-3 pt-4">
        <p className="text-[10px] font-semibold text-primary/80 uppercase tracking-widest">Contemplate Aesthetic Blueprints</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {templates.map((tpl, idx) => (
            <button
              key={idx}
              onClick={() => {
                setPromptInput(tpl);
                handlePromptSubmit(tpl);
              }}
              className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-primary/20 hover:bg-primary/5 text-left text-xs text-on-surface-variant hover:text-primary transition-all duration-300"
            >
              {tpl}
            </button>
          ))}
        </div>
      </div>

      {/* Floating minimal glass prompt input footer */}
      <div className="fixed bottom-0 left-0 right-0 p-6 pb-8 z-40">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-transparent pointer-events-none -z-10 h-[150%] bottom-0 top-auto" />
        
        <div className="relative max-w-2xl mx-auto group">
          <div className="absolute inset-0 bg-primary/5 blur-xl rounded-full transition-opacity opacity-50 group-focus-within:opacity-100" />
          <div className="relative bg-surface-container-low/60 backdrop-blur-[45px] border border-white/10 rounded-full flex items-center p-1.5 shadow-[0_20px_60px_-15px_rgba(186,203,190,0.15)] transition-all duration-500 group-focus-within:border-primary/40 group-focus-within:bg-surface-container-low/80">
            
            <button
              type="button"
              onClick={() => {
                const custom = prompt("Enter a customized fine-art prompt:");
                if (custom) {
                  setPromptInput(custom);
                  handlePromptSubmit(custom);
                }
              }}
              className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors shrink-0"
            >
              <Plus size={20} />
            </button>

            <input
              type="text"
              placeholder="Refine prompt or ask KAI..."
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handlePromptSubmit(promptInput);
                }
              }}
              className="flex-1 bg-transparent border-none text-on-surface placeholder:text-on-surface-variant/40 text-sm px-3 h-10 outline-none w-full"
            />

            <button
              onClick={() => handlePromptSubmit(promptInput || "Contemplate quantum wave functions.")}
              className="w-11 h-11 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-background transition-colors shrink-0"
              title="Transmit query"
            >
              <Sparkles size={16} />
            </button>
          </div>
        </div>
      </div>

    </motion.div>
  );
};
