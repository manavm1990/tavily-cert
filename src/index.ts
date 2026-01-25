import { tvly } from "./tavily-client";

const response = await tvly.search("Who is Leo Messi?");

console.info(response);
