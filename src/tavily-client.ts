import { tavily } from "@tavily/core";
import envSchema from "./env.types";

const { TAVILY_API_KEY } = envSchema.parse(process.env);

export const tvly = tavily({
  apiKey: TAVILY_API_KEY,
});
