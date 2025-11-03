
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you might want to handle this more gracefully.
  // For this context, we assume the key is always available.
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateExplanation = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a world-class Express.js expert and tutor. Explain the following concept clearly, concisely, and accurately for a developer learning the framework. Provide a simple but practical code example in a markdown block. Concept: "${prompt}"`,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating explanation from Gemini API:", error);
    if (error instanceof Error) {
        return `An error occurred while fetching the explanation: ${error.message}`;
    }
    return "An unknown error occurred while fetching the explanation.";
  }
};
