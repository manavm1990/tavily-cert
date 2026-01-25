import { tvly } from "./tavily-client";

const response = await tvly.extract(
  ["https://en.wikipedia.org/wiki/Artificial_intelligence"],
  { extractDepth: "basic" },
);

console.info(response);
