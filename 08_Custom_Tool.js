import { tool } from "@langchain/core/tools";
import { z } from "zod";

function filterProducts({ productName, query, category, minPrice, maxPrice }) {
  const searchTerm = (query || productName || "").trim().toLowerCase();

  return products.filter((p) => {
    const matchesText =
      !searchTerm ||
      p.name.toLowerCase().includes(searchTerm) ||
      p.category.toLowerCase().includes(searchTerm) ||
      p.brand.toLowerCase().includes(searchTerm) ||
      p.description.toLowerCase().includes(searchTerm) ||
      p.tags.some((tag) => tag.toLowerCase().includes(searchTerm));

    const matchesCategory =
      !category || p.category.toLowerCase() === category.trim().toLowerCase();

    const matchesMin = minPrice === undefined || p.price >= minPrice;
    const matchesMax = maxPrice === undefined || p.price <= maxPrice;
    return matchesText && matchesCategory && matchesMin && matchesMax;
  });
}

const schema = z.object({
  productName: z.string().optional().describe("Exact or partial product name"),
  query: z.string().optional().describe("Keyword"),
  category: z.string().optional().describe("Category name"),
  minPrice: z.number().nonnegative().optional().describe("Minimum USD price"),
  maxPrice: z.number().nonnegative().optional().describe("Maximum USD price"),
});

const productTool = tool(
  async (input) => {
    console.log("Custom Tool Called:", input);
    if (
      input.minPrice !== undefined &&
      input.maxPrice !== undefined &&
      input.minPrice > input.maxPrice
    ) {
      return JSON.stringify({ error: "Invalid price range" });
    }

    const matches = filterProducts(input);
    if (!matches.length) {
      return JSON.stringify({
        count: 0, products: [], message: "No products matched your criteria.",
      });
    }
    return JSON.stringify({ count: matches.length, products: matches });
  },
  {
    name: "product_catalog",
    description: "Search store products by keyword, category or inclusive USD price range.",
    schema,
  }
);

export const agent = createAgent({
  model: llm,
  tools: [productTool],
  systemPrompt: "Use product_catalog for store questions. Pass both price bounds when provided. Use USD and only state facts returned by the tool.",
});