import { ChatGoogle } from "@langchain/google";
import 'dotenv/config'

//Validate API key
if (!process.env.GEMINI_API_KEY) {
  throw new Error("Missing GEMINI_API_KEY in level-1/.env");
}
console.log("STEP 1: API key is configured");

export const model = new ChatGoogle({
  model: process.env.GEMINI_MODEL || "gemini-3.8-flash",
  apiKey: process.env.GEMINI_API_KEY,
  temperature: 0.7,
  maxRetries: 3,
});
console.log("STEP 2: Langchain Gemini client initialized");