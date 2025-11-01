
import { GoogleGenAI, Chat } from "@google/genai";
import { translations } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export function initializeChat(language: 'en' | 'kn'): Chat {
  const systemInstruction = translations[language]?.systemInstruction || translations.en.systemInstruction;
  
  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction,
    },
    history: [],
  });
  return chat;
}
