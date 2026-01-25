import { tvly } from "./tavily-client";

const response = await tvly.crawl("https://docs.tavily.com", {
  maxDepth: 3,
  maxBreadth: 30,
  limit: 100,
  selectPaths: ["/documentation/.*", "/sdk/.*"],
  excludePaths: ["/private/.*", "/admin/.*"],
  allowExternal: false,
  extractDepth: "advanced",
});

console.info(response);
