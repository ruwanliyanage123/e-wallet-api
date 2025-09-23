import { z } from "zod";

export const createHoldingSchema = z.object({
    body: z.object({
        portfolioId: z.string().cuid(),
        assetId: z.string().cuid(),
        quantity: z.number().nonnegative(),
        avgPrice: z.number().nonnegative(),
    }),
});

export const createTransactionSchema = z.object({
    body: z
        .object({
            holdingId: z.string().cuid(),
            type: z.enum(["BUY", "SELL", "DEPOSIT", "WITHDRAW", "DIVIDEND", "INTEREST"]),
            quantity: z.number().optional(), // required for BUY/SELL
            price: z.number().optional(),
            amount: z.number().optional(), // for cash-like ops
            occurredAt: z.string().datetime().optional(),
            note: z.string().optional(),
        })
        .refine(
            (data) => {
                if (data.type === "BUY" || data.type === "SELL") {
                    return data.quantity && data.price;
                }
                if (["DEPOSIT", "WITHDRAW", "DIVIDEND", "INTEREST"].includes(data.type)) {
                    return typeof data.amount === "number";
                }
                return true;
            },
            {
                message: "Invalid transaction payload for type",
                path: ["type"], // shows error on the 'type' field
            }
        ),
});
