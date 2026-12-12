# GenAI-L-D

A step-by-step learning repo for building generative AI apps in Node.js with Google Gemini. Each numbered file adds one idea: a raw SDK call, an Express route, LangChain, and then tool-calling agents: one that searches the web with Tavily and one that uses a custom product-catalog tool.

## What's inside

| File | What it does |
|------|--------------|
| `01_SDK_Gemini.js` | Sets up the Gemini client with the `@google/genai` SDK and exports `ai` and `model` |
| `02_First_LLM_Call.js` | Standalone script: makes one `generateContent` call and prints the response |
| `03_SDK_Route.js` | Express router: `POST /sdk/generate` calls Gemini through the SDK |
| `04_Langchain.js` | Sets up a LangChain `ChatGoogle` model and exports `model` |
| `05_Langchain_Route.js` | Express router: `POST /langchain/generate` calls Gemini through LangChain |
| `06_Taviliy_Integrarion.js` | Builds a LangChain agent (`createAgent`) that can use the Tavily web search tool |
| `07_Tavily_Agent_Route.js` | Express router: `POST /agent/generate` runs the search agent |
| `08_Custom_Tool.js` | Defines a custom `product_catalog` tool (zod schema, filters by keyword, category and USD price range) and an agent that uses it. Work in progress: not mounted in `index.js`, and it still needs imports for `createAgent` and `llm` plus a `products` data array |
| `index.js` | Express server on port 3000 that mounts all three routers |
| `assignments/` | Practice exercises (empty for now) |

## Setup

**Prerequisites:** Node.js 20 or newer, a [Gemini API key](https://aistudio.google.com/apikey) and a [Tavily API key](https://app.tavily.com).

```bash
npm install
```

Create a `.env` file in the project root. It is gitignored, so it is never committed.

```env
GEMINI_API_KEY=your-gemini-key
TAVILY_API_KEY=tvly-your-tavily-key
# Optional, defaults to gemini-3.8-flash
GEMINI_MODEL=gemini-3.8-flash
```

## Run

Start the server:

```bash
node index.js
# or, to restart automatically when files change
npx nodemon index.js
```

To run the standalone script instead:

```bash
node 02_First_LLM_Call.js
```

## API

Every endpoint takes a JSON body with a `prompt` field. A missing `prompt` returns `400`.

| Endpoint | Uses | Returns |
|----------|------|---------|
| `POST /sdk/generate` | `@google/genai` SDK directly (output capped at 100 tokens) | Full SDK response as JSON |
| `POST /langchain/generate` | LangChain `ChatGoogle` | LangChain message as JSON |
| `POST /agent/generate` | LangChain agent with Tavily search | The agent's final answer, with sources |

Example request:

```bash
curl -X POST http://localhost:3000/agent/generate \
  -H "Content-Type: application/json" \
  -d '{"prompt": "What is the latest stable Node.js version?"}'
```

## How the agent works

`createAgent` runs a loop. Gemini reads the prompt and decides whether it needs current information. If it does, it calls the `tavily_search` tool, which returns up to 5 web results. Gemini then answers from those results and cites them. The system prompt tells it not to guess and to write plain-language search queries, because Tavily rejects queries that contain only `site:` operators.

## Custom tool (08)

`08_Custom_Tool.js` shows how to write your own tool instead of using a prebuilt one. `product_catalog` takes optional `productName`, `query`, `category`, `minPrice` and `maxPrice` fields, validated by a zod schema. It rejects a price range where the minimum is above the maximum, and returns matches as JSON. The agent's system prompt tells it to use the tool for store questions and to state only facts the tool returned.

## Notes

- **Free-tier limits:** Gemini's free tier allows a limited number of requests per day for each model. One agent request uses at least two Gemini calls: one to decide to search and one to write the answer. When the limit is reached, requests fail with a quota error until it resets.
- **Text responses from the agent:** Gemini 3 models can return message content as an array of parts. If `/agent/generate` sends JSON instead of plain text, change `.content` to `.text` in `07_Tavily_Agent_Route.js`.

## Tech stack

Node.js (ES modules) · Express 5 · `@google/genai` · LangChain (`langchain`, `@langchain/google`, `@langchain/tavily`) · dotenv
