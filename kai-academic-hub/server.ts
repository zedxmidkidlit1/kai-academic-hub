import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const PORT = 3000;

// Lazy initialize Gemini clients
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    aiInstance = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API endpoint for general KAI chatting/academic coaching
  app.post("/api/kai/chat", async (req, res) => {
    try {
      const { prompt, history } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        // Fallback simulated intelligent response in theme
        return res.json({
          text: `*A gentle mist circles through your screen as KAI speaks in a calm, echoing tone:* \n\n"I notice you mentioned: *'${prompt}'*. \n\nI am currently operating in offline tranquility mode (simulation). To unlock my real-time planetary engine, please configure your **GEMINI_API_KEY** in the Secrets drawer. However, in this space, let us contemplate the elegance of **${prompt.substring(0, 15)}...** mathematically."`
        });
      }

      const ai = getGeminiClient();
      
      // We build standard contents
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are KAI, a serene, poetically spoken AI learning companion with an atmosphere of academic elegance. Keep answers concise, beautiful, readable, and in clear Markdown. Address the user with gentle intelligence. Use formatting like bold terms and blockquotes to resemble a sophisticated sage.",
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API error:", error);
      res.status(500).json({ error: error.message || "Failed to communicate with KAI." });
    }
  });

  // API endpoint for generating bespoke daily notifications/briefs
  app.post("/api/kai/briefing", async (req, res) => {
    try {
      const { tasks, currentClass } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.json({
          briefing: "Your atmosphere is synced. You have 2 focus items today. KAI has generated notes for your upcoming lectures.",
          suggestion: "Take deep, slow breaths before starting Quantum Mechanics."
        });
      }

      const ai = getGeminiClient();
      const taskList = tasks ? tasks.map((t: any) => `${t.title} (due ${t.dueDate})`).join(", ") : "no immediate tasks";
      
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Create a brief academic notification (max 3 sentences) in KAI's serene tone. Today's current lectures: ${currentClass || "Physics/Algorithms"}. Today's homework assignments: ${taskList}. Structure it poetically advising them of their light/heavy load.`,
        config: {
          systemInstruction: "You are KAI. Frame briefings beautifully, encouraging continuous fluid focus. Do not include headers, just a pure, tranquil paragraph.",
        }
      });

      res.json({ briefing: response.text });
    } catch (error: any) {
      res.json({ briefing: "Your day looks clear and bright. Focus on your priorities with calm determination." });
    }
  });

  // API endpoint for Ethereal Portrait Refinement & Details
  app.post("/api/kai/generate-portrait", async (req, res) => {
    try {
      const { prompt } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        // Return a beautifully simulated prompt expansion for image generation
        return res.json({
          title: "Symphony of Shaded Thoughts",
          description: `A stunning fluid illustration expanding on "${prompt}". A figure captured in multiple continuous exposure sheets, dressed in flowing cotton, sliding elegantly into a sea of sage brush and foggy gray mists.`,
          aspectRatio: "3:4",
          style: "Fine Art / Fluid Glassmorphism",
          colors: ["#2d3a30", "#8a9a8e", "#e5e9e6", "#101413"]
        });
      }

      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Given the portrait prompt: "${prompt}", create a cohesive visual art title and a dreamy fine-art desaturated design description. Structure the response strictly in JSON matching the schema provided.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "A poetic, short title for the portrait" },
              description: { type: Type.STRING, description: "A highly descriptive, atmospheric aesthetic description explaining what is captured in the image" },
              aspectRatio: { type: Type.STRING, description: "A suggested aspect ratio e.g. '3:4' or '1:1'" },
              style: { type: Type.STRING, description: "E.g. Fine-art photography, liquid glassmorphism, oil smudge portrait" },
              colors: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of 4 hex colors describing the palette"
              }
            },
            required: ["title", "description", "aspectRatio", "style", "colors"]
          }
        }
      });

      const parsed = JSON.parse(response.text || "{}");
      res.json(parsed);
    } catch (error: any) {
      res.status(500).json({ error: "Failed to generate portrait details: " + error.message });
    }
  });

  // Handle static assets/Vite setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[KAI Server] Full stack environment active on http://0.0.0.0:${PORT}`);
  });
}

startServer();
