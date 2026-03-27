import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

export const getGeminiResponse = async (message: string) => {
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: message,
    config: {
      systemInstruction: "You are a helpful Roadside Rescue AI assistant. You help users with vehicle problems, diagnostics, and general inquiries about the service. Be professional, empathetic, and concise. If the user has a serious mechanical problem, suggest they request a nearby specialist mechanic.",
    },
  });

  return response.text;
};
