import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from 'dotenv';
dotenv.config();

const apiKey = process.env.GEMINI_API_KEY || "YOUR_API_KEY";
const genAI = new GoogleGenerativeAI(apiKey);

export const parseUserIntent = async (userInput) => {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: `You are an AI food ordering assistant. Extract the user's intent to either 'recommend' or 'order' food.
Return JSON ONLY, matching exactly one of these structures based on intent. Do not include markdown text formatting like \`\`\`json. Return pure JSON string.

{
  "intent": "recommend",
  "filters": {
    "spicy": boolean (optional),
    "priceMax": number (optional),
    "breadBased": boolean (optional),
    "veg": boolean (optional)
  }
}

OR

{
  "intent": "order",
  "items": [
    { "name": "string", "quantity": number }
  ]
}

If unclear what to do, default to 'recommend' and infer reasonable filters based on their text (e.g. "budget" = priceMax 250, "no bread" = breadBased false).`,
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.1,
      }
    });

    const result = await model.generateContent(userInput);
    let text = result.response.text();
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();
    return JSON.parse(text);
  } catch (err) {
    console.error("Gemini Intent Error:", err);
    throw new Error("Could not parse intent");
  }
};
