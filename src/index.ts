import { tvly } from "./tavily-client";

const response = await tvly.search("2026 trends in web-agent search APIs", {
  searchDepth: "advanced",
  topic: "news",
  maxResults: 10,
  includeRawContent: "markdown",
  excludeDomains: ["some-spammy-site.com", "low-quality-blog.org"],
});

console.info(response);
