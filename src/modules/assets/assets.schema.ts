import { z } from "zod";

export const createAssetSchema = z.object({
    name: z.string(),
    symbol: z.string().optional(),
    categoryId: z.number(), // 🔥 Fix: expect integer
    currency: z.string().optional(),
    sharePrice: z.number().optional(),
    amount: z.number().optional(),
});
