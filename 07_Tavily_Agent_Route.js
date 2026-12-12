import express from "express";

import {agent} from "./06_Taviliy_Integrarion.js";

const agentRouter = express.Router();

agentRouter
    .route("/generate")
    .post(async (req, res) => {
        try {
            const prompt = req.body.prompt;
            if (!prompt) return res.status(400).json({ error: "prompt is required" });
            const result = await agent.invoke({
                messages: [{ role: "user", content: prompt }],
            });
            return res.send(result.messages.at(-1).content);
        }
        catch (error) {
            console.error("Error during content generation:", error);
            res.status(500).send("Error during content generation");
        }
    });

export default agentRouter;