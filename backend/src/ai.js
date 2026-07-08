import { GoogleGenAI } from "@google/genai";

export async function generateText(apiKey, prompt) {
  const ai = new GoogleGenAI({
    apiKey,
  });

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  return response.text;
}

