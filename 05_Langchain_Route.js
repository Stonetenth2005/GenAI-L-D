import {model} from "./04_Langchain.js";
import express from "express";

const langChainRouter = express.Router();

langChainRouter
  .route("/generate")
  .post(async (req, res) => {
    try {
        const prompt = req.body.prompt;
        if (!prompt) return res.status(400).json({ error: "prompt is required" });
        const response = await model.invoke(prompt);
        res.json(response);
    } catch (error) {
        console.error("Error during content generation:", error);
        res.status(500).send("Error during content generation");
    }
  });

export default langChainRouter;