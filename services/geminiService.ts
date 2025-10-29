
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import type { Message, Persona } from '../types';

let ai: GoogleGenAI | null = null;
let chat: Chat | null = null;

const getAI = () => {
  if (!ai) {
    if (!process.env.API_KEY) {
      throw new Error("API_KEY environment variable not set");
    }
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return ai;
};

const initializeChat = (persona: Persona) => {
    const genAI = getAI();
    chat = genAI.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: persona.systemInstruction,
            tools: [{ googleSearch: {} }],
        },
    });
};

export const sendMessageToAI = async (
  newMessage: Message,
  persona: Persona,
): Promise<GenerateContentResponse> => {
  if (!chat) {
    initializeChat(persona);
  }

  if (!chat) {
    throw new Error("Chat could not be initialized.");
  }

  const response = await chat.sendMessage({ message: newMessage.text });
  return response;
};

export const resetChat = () => {
    chat = null;
};
