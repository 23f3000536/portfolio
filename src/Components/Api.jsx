import { personalInfo } from "../assets/aidata";
import { GoogleGenAI } from "@google/genai";
// src/config/googleAI.js
export const googleAIConfig = {
  apiKey: import.meta.env.VITE_GEMINI_API_KEY || '',
};
export async function getAIResponse(question) {
  const ai = new GoogleGenAI({ apiKey: googleAIConfig.apiKey });
  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash-001",
    contents: [
      {
        role: "user",
        parts: [{ text: `${personalInfo}\n\nUser Question: ${question}` }],
      },
    ],
  });
  if (response) {
    return response.text;
  } else {
    return "No response received from AI.";
  }
}
