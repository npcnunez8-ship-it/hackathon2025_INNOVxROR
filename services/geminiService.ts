import { GoogleGenAI } from "@google/genai";
import { CropAnalysisResult } from "../types";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY is not set in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateCropAdvice = async (
  query: string, 
  weatherContext?: string
): Promise<string> => {
  try {
    const ai = getClient();
    const systemInstruction = `You are an expert agricultural advisor for farmers in Bangladesh named "KrishiBondhu AI". 
    Your goal is to provide practical, easy-to-understand farming advice in the language requested by the user or implied by the prompt.
    - Focus on crops common in Bangladesh (Rice, Jute, Mango, Potato, etc.).
    - Use a helpful and encouraging tone.
    - Keep answers concise (max 4-5 sentences unless detailed details are asked).
    - If weather context is provided, consider it in your advice.`;

    const prompt = weatherContext 
      ? `Current Weather Context: ${weatherContext}\n\nFarmer's Question: ${query}`
      : query;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "I apologize, I could not generate advice at this moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Network error. Please check your connection or try again later.";
  }
};

export const analyzeCropImage = async (base64Image: string, lang: 'bn' | 'en'): Promise<CropAnalysisResult> => {
  try {
    const ai = getClient();
    
    // Clean base64 string if it contains data:image/ prefix
    const cleanBase64 = base64Image.split(',')[1] || base64Image;

    const prompt = `Analyze this crop image for a farmer in Bangladesh.
    1. Identify the crop.
    2. Determine if it is healthy or diseased.
    3. If diseased, name the disease.
    4. Provide 2 short actionable treatments.
    
    Output JSON ONLY in this format:
    { "status": "Healthy/Diseased (use Bengali if lang is bn)", "diagnosis": "Details...", "advice": ["Tip 1", "Tip 2"] }
    
    Translate the values to ${lang === 'bn' ? 'Bangla' : 'English'}.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          { inlineData: { mimeType: 'image/jpeg', data: cleanBase64 } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const result = JSON.parse(text);
    
    // Normalize status for UI color logic
    const isRotten = result.status.toLowerCase().includes("disease") || 
                     result.status.includes("রোগ") || 
                     result.status.toLowerCase().includes("bad");

    return {
      status: result.status,
      color: isRotten ? "text-red-600" : "text-green-600",
      advice: result.advice || ["Consult a local expert."],
      confidence: "AI Analysis"
    };

  } catch (error) {
    console.error("Gemini Vision Error:", error);
    return {
      status: "Error",
      color: "text-red-600",
      advice: ["Could not analyze image. Please try again."],
      confidence: "Error"
    };
  }
};