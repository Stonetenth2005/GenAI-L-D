import express from "express";
import sdkRouter from "./03_server_llm.js";
import langChainRouter from "./05_LangchainBot.js";


const app = express();

const PORT = 3000;

app.use(express.json());

app.use("/sdk", sdkRouter);
app.use("/langchain", langChainRouter);

app.get("/", (req, res) => {
  res.send("Hello, World!");
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})

