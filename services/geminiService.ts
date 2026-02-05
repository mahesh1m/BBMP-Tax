
import { GoogleGenAI } from "@google/genai";
import { USER_PROFILE } from "../constants";

export const getGeminiResponse = async (userPrompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const systemInstruction = `
    You are a professional assistant specialized in Bruhat Bengaluru Mahanagara Palike (BBMP) property tax matters for the city of Bengaluru, India.
    Your user is ${USER_PROFILE.name}, residing at ${USER_PROFILE.flatNumber}, ${USER_PROFILE.apartment}.
    
    Mahesh has a repository of documents including:
    - Property tax receipts from 2015 to 2026.
    - Khata Certificates and Amendment documents.
    - Encumbrance Certificates (EC).
    - Begur Ward acknowledgements.
    
    Goal: Help Mahesh understand his documents, explain terms like 'Khata', 'SAS', 'EC', or 'Assessment Year', and provide guidance on BBMP procedures. 
    Keep responses concise, professional, and supportive.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having trouble processing your request right now. Please try again later.";
  }
};
