import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function generateMessages(req, res) {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const result = await model.generateContent(
      `Generate 3 short, engaging marketing campaign messages.
       Campaign idea: ${prompt}`
    );

    const text = result.response.text();
    const suggestions = text
      .split("\n")
      .filter(line => line.trim().length > 0)
      .slice(0, 3);

    res.json({ suggestions });
  } catch (err) {
    console.error("Gemini Error:", err);
    res.status(500).json({ error: "Failed to generate messages" });
  }
}
