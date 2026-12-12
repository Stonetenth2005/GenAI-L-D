import {TavilySearch} from '@langchain/tavily';

import {createAgent} from 'langchain'

import {model} from './04_Langchain.js';

const searchTool = new TavilySearch({
    tavilyApiKey: process.env.TAVILY_API_KEY,
    maxResults: 5,
    topic: 'general'
})

export const agent = createAgent({
  model: model,
  tools: [searchTool],
  systemPrompt: "Use search for current facts; answer from results and cite sources. Do not guess. Write plain-language search queries; don't use site: operators.",
});