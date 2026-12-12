import express from "express";
import sdkRouter from "./03_SDK_Route.js";
import langChainRouter from "./05_Langchain_Route.js";
import agentRouter from "./07_Tavily_Agent_Route.js";


const app = express();

const PORT = 3000;

app.use(express.json());

app.use("/sdk", sdkRouter);
app.use("/langchain", langChainRouter);
app.use("/agent", agentRouter);

app.get("/", (req, res) => {
  res.send("Hello, World!");
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})

