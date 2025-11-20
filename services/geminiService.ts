import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ADVISOR_SYSTEM_INSTRUCTION } from '../constants';

const apiKey = process.env.API_KEY || '';

// Helper to check if API key is present to prevent crashes in UI
export const isGeminiConfigured = (): boolean => {
  return !!apiKey;
};

export const sendMessageToGemini = async (
  history: { role: 'user' | 'model'; text: string }[],
  newMessage: string,
  language: 'en' | 'ar' = 'en'
): Promise<string> => {
  if (!apiKey) {
    return language === 'ar' 
      ? "خطأ في التكوين: مفتاح API مفقود." 
      : "Configuration Error: API Key is missing. Please check your environment variables.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    // Append language instruction
    const langInstruction = language === 'ar' 
      ? " IMPORTANT: Respond in Arabic language only." 
      : " IMPORTANT: Respond in English language.";

    const systemInstructionWithLang = ADVISOR_SYSTEM_INSTRUCTION + langInstruction;

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemInstructionWithLang,
        temperature: 0.7,
      },
      history: history.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      }))
    });

    const result: GenerateContentResponse = await chat.sendMessage({
      message: newMessage
    });

    return result.text || (language === 'ar' ? "تدرب بجد! لم أستطع معالجة الطلب." : "Train harder! I couldn't process that request.");
  } catch (error) {
    console.error("Gemini API Error:", error);
    return language === 'ar' ? "فشل النظام! يرجى المحاولة لاحقاً." : "System failure! Please try again later.";
  }
};
