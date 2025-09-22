import { z } from "zod";
export const createAssetSchema = z.object({
    body: z.object({
        name: z.string().min(1),
        symbol: z.string().optional(),
        categoryId: z.number().int(),
        currency: z.string().optional(),
        meta: z.any().optional()
    }),
});
