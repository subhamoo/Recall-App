import express from "express";
import path from "path";
import dns from "dns";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize GoogleGenAI lazily as instructed in our guidelines
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      console.warn("WARNING: GEMINI_API_KEY is not configured or still using placeholder.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// 1. Health check & configuration checker
app.get("/api/health", (req, res) => {
  const hasKey = !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY";
  res.json({
    status: "ok",
    geminiConfigured: hasKey,
    timestamp: new Date().toISOString()
  });
});

// 2. Capture & Processing Pipeline API
// Extracts metadata, summaries, transcripts, and tags for captured YouTube links, Instagram posts, websites, or raw text.
app.post("/api/process", async (req, res) => {
  const { url, text, type } = req.body;
  
  if (!url && !text) {
    return res.status(400).json({ error: "Missing required content: either 'url' or 'text' must be provided." });
  }

  try {
    const ai = getGeminiClient();
    
    let contentToProcess = "";
    let mediaTypeContext = "general website";
    
    if (url) {
      contentToProcess = `URL: ${url}`;
      if (url.includes("youtube.com") || url.includes("youtu.be")) {
        mediaTypeContext = "YouTube Video";
      } else if (url.includes("instagram.com")) {
        mediaTypeContext = "Instagram Reel or Post";
      } else {
        mediaTypeContext = "General Webpage";
      }
    } else {
      contentToProcess = `Raw Text Input: ${text}`;
      mediaTypeContext = "Plain Text Note";
    }

    const systemPrompt = `You are the core processing engine of "Recall", an AI Second Brain system.
Your mission is to intelligently analyze the input and extract structured information.
Based on the input type (${mediaTypeContext}), generate:
1. An elegant, premium, reader-friendly 'title' (Max 60 chars).
2. A high-quality 'summary' mapped in clean markdown (with bullet points and bold sections, ~2-3 paragraphs, professionally styled).
3. A conceptual, chapter-by-chapter detailed 'transcript' or content breakdown capturing key quotes or structural learning points.
4. An array of 3-5 dynamic, relevant categories/interests as 'tags'.

Always reply with a strictly formatted JSON object conforming to this schema:
{
  "title": "string",
  "summary": "string",
  "transcript": "string",
  "tags": ["string"]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        { text: systemPrompt },
        { text: `Analyze this content and generate JSON:\n${contentToProcess}\n${text ? `Submitted notes: ${text}` : ""}` }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Highly polished web page, video, or note title" },
            summary: { type: Type.STRING, description: "Detailed Markdown-formatted analysis and key takeaways" },
            transcript: { type: Type.STRING, description: "Polished educational timeline, chapter list, or structured breakdown with timeframes if YouTube/Instagram" },
            tags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 to 5 lowercase tags, e.g., coding, business, fitness, mastery"
            }
          },
          required: ["title", "summary", "transcript", "tags"]
        }
      }
    });

    const textResponse = response.text || "{}";
    const data = JSON.parse(textResponse.trim());

    res.json({
      success: true,
      data: {
        title: data.title || (url ? "Captured Bookmark" : "Saved Quick Note"),
        summary: data.summary || "Summary generation in progress.",
        transcript: data.transcript || "Transcript breakdown unavailable.",
        tags: data.tags || ["saved"],
        sourceType: mediaTypeContext === "YouTube Video" ? "youtube" : 
                    mediaTypeContext === "Instagram Reel or Post" ? "instagram" : 
                    url ? "website" : "text",
        url: url || undefined
      }
    });

  } catch (error: any) {
    console.error("Pipeline processing failure:", error);
    res.status(500).json({
      success: false,
      error: "AI Extraction failed",
      message: error.message || String(error)
    });
  }
});

// 3. RAG Search and Conversational Assistant API
// Implements the specific prompt constraint: "Answer only using information from the user's saved vault."
app.post("/api/chat", async (req, res) => {
  const { messages, vaultItems } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is required." });
  }

  try {
    const ai = getGeminiClient();
    
    // Compile Vault contexts to feed to Gemini RAG
    const itemsContext = (vaultItems || [])
      .map((item: any, i: number) => {
        return `[Source #${i+1}]
Type: ${item.type} (${item.sourceType})
Title: ${item.title}
Saved Date: ${new Date(item.createdAt).toLocaleDateString()}
URL/Source: ${item.url || "Manual Note"}
Tags: ${item.tags ? item.tags.join(", ") : "None"}
Summary Content: 
${item.summary || "No summary available."}
------------------------------`;
      })
      .join("\n\n");

    const systemPrompt = `You are Recall AI, a professional cognitive companion and user's second brain. 
Your primary source of intelligence is the user's saved vault. Here is their stored knowledge vault context:

=== USER SAVED VAULT CONTEXT ===
${itemsContext || "The user's vault is currently completely empty. No items have been captured yet."}
================================

Strict Rules:
1. Answer the user's query ONLY using information from their saved vault context outlined above.
2. If the user asks about something that is not present, or if the information is unavailable in the vault context, respond EXACTLY with: "I couldn't find that in your Recall vault."
3. Always cite your sources by referencing their Title. Include a small Markdown superscript footnote or bracket citations (e.g. "[Figma Auto Layout mastery]" or "[Source: Atomic Habits Summary]") at the end of statements.
4. Maintain a warm, highly polished, premium, professional conversational persona. Use clean Markdown elements in your reply.`;

    const formattedContents = messages.map((msg: any) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }]
    }));

    // Inject system guidelines in the correct configuration parameter
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.3,
      }
    });

    const aiReply = response.text || "I was unable to process your request.";

    // Intelligently map citations used in response
    const matchedCitations: Array<{ title: string; url?: string; type: string }> = [];
    (vaultItems || []).forEach((item: any) => {
      if (aiReply.toLowerCase().includes(item.title.toLowerCase()) || 
          (item.tags && item.tags.some((tag: string) => aiReply.toLowerCase().includes(tag.toLowerCase())))) {
        if (!matchedCitations.some((c) => c.title === item.title)) {
          matchedCitations.push({
            title: item.title,
            url: item.url,
            type: item.type
          });
        }
      }
    });

    res.json({
      success: true,
      reply: aiReply,
      citations: matchedCitations
    });

  } catch (error: any) {
    console.error("RAG Chat processing failure:", error);
    res.status(500).json({
      success: false,
      error: "Recall RAG Assistant failure",
      message: error.message || String(error)
    });
  }
});

// Configure Vite or Static production serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving production builds from dist/ folder...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Recall server successfully listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
