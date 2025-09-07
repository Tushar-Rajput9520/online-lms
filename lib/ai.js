if (!process.env.GEMINI_API_KEY) {
  throw new Error("Missing GEMINI_API_KEY in environment variables");
}

import { GoogleGenerativeAI } from "@google/generative-ai";

export const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
