import { tvly } from "./tavily-client";

const response = await tvly.search("latest trends in generative AI 2026", {
  searchDepth: "advanced",
  topic: "news",
  timeRange: "week",
  maxResults: 10,
  includeRawContent: "markdown",
  excludeDomains: ["some-spammy-site.com", "low-quality-blog.org"],
});

console.info(response);
