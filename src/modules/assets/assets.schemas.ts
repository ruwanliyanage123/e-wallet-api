import { z } from "zod";

export const createAssetSchema = z.object({
    name: z.string().min(2),
    symbol: z.string().min(1),
    categoryId: z.string().cuid(),   // ✅ expect cuid string now
    currency: z.string().min(2),
    sharePrice: z.number().nonnegative().optional(),
    amount: z.number().nonnegative().optional(),
});
