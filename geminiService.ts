
import { GoogleGenAI } from "@google/genai";
import { scheduleData } from "./data";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const askAboutSchedule = async (question: string) => {
  const context = JSON.stringify(scheduleData);
  const prompt = `
    Context: You are an assistant for the "Semana de Desarrollo Institucional" at I.E. Nuestra Señora de la Candelaria.
    Here is the schedule data: ${context}
    
    User Question: ${question}
    
    Answer clearly and concisely in Spanish. If the information isn't in the schedule, say so politely.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.95,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Lo siento, hubo un problema al procesar tu pregunta. Por favor intenta de nuevo.";
  }
};
