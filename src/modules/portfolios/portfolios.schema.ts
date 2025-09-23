import { z } from "zod";
export const createPortfolioSchema = z.object({
    body: z.object({ name: z.string().min(1) }),
});
