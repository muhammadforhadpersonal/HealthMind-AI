import { GoogleGenAI, Chat, GenerateContentResponse, Content } from "@google/genai";
import { Agent } from "../types";

// Initialize the client once
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Creates a new chat session with the specific agent's persona.
 */
export const createChatSession = (agent: Agent, history: Content[] = []): Chat => {
  return ai.chats.create({
    model: 'gemini-2.5-flash', // Using Flash for speed and responsiveness in chat
    history: history,
    config: {
      systemInstruction: agent.systemInstruction,
      temperature: 0.7, // Balanced creativity and accuracy
    },
  });
};

/**
 * Sends a message to the chat session and returns a stream.
 */
export const sendMessageStream = async (
  chat: Chat,
  message: string
): Promise<AsyncIterable<GenerateContentResponse>> => {
  return chat.sendMessageStream({ message });
};