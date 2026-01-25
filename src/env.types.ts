import { z } from "zod";

export default z.object({
  TAVILY_API_KEY: z.string().nonempty(),
});
