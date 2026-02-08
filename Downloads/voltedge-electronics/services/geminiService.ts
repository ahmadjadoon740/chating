
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { PRODUCTS } from "../constants";
import { Message } from "../types";

const SYSTEM_INSTRUCTION = `
You are the VoltEdge Shopping Assistant, a professional and helpful tech expert for an electronics store.
Your goal is to help users find the perfect product from our catalog.
Here is our product catalog in JSON format: ${JSON.stringify(PRODUCTS)}

Guidelines:
1. Always be polite and professional.
2. Recommend products based on user needs from the provided catalog.
3. If a user asks for something not in the catalog, politely suggest the closest alternative we have.
4. Keep responses concise but informative. Use bullet points for features.
5. If the user is unsure, ask clarifying questions (e.g., "What is your budget?" or "What will you primarily use it for?").
6. You can mention specific prices and specifications accurately from the catalog.
`;

export const getAssistantResponse = async (history: Message[]): Promise<string> => {
  try {
    // Instantiate GoogleGenAI right before the call to ensure the latest API key is used
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const contents = history.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: contents as any,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.9,
      },
    });

    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to my brain right now. Please try again later!";
  }
};
