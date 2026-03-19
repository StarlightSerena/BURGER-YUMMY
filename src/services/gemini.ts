import { GoogleGenAI } from "@google/genai";
import { MenuItem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const getFoodRecommendations = async (userQuery: string, menu: MenuItem[]) => {
  try {
    const model = "gemini-3-flash-preview";
    const prompt = `
      You are a McDonald's India AI assistant. 
      Based on the user's query: "${userQuery}"
      And the available menu: ${JSON.stringify(menu.map(m => ({ id: m.id, name: m.name, price: m.price, veg: m.veg })))}
      Recommend 2-3 items that would be perfect for them. 
      Format your response as a JSON array of item IDs and a short reason for each.
      Example: [{"id": "1", "reason": "Perfect for a quick veg snack!"}]
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Gemini Error:", error);
    return [];
  }
};
