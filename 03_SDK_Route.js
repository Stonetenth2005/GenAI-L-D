import {ai, model} from './01_SDK_Gemini.js';
import express from "express";

const sdkRouter = express.Router();

sdkRouter
  .route("/generate")
  .post(async (req, res) => {
    try {
      const prompt = req.body.prompt
      if (!prompt) return res.status(400).json({ error: "prompt is required" });
      const response = await ai.models.generateContent({
          model: model,
          contents: prompt,
          config: {
              maxOutputTokens: 100,
          }
      });

      res.json(response);

    } catch (error) {
        console.error("Error during content generation:", error);
        res.status(500).send("Error during content generation");
    }
  })

export default sdkRouter;