import { Request, Response } from "express";
import prisma from "../../utils/prisma";
import { createAssetSchema } from "./assets.schema";

// GET all assets
export async function getAssetsHandler(req: Request, res: Response) {
    try {
        const assets = await prisma.asset.findMany({
            include: { category: true },
        });
        return res.json(assets);
    } catch (err: any) {
        return res.status(500).json({ error: err.message });
    }
}

// CREATE asset
export async function createAssetHandler(req: Request, res: Response) {
    try {
        // Force categoryId to number since JSON can send strings
        const parsed = createAssetSchema.parse({
            ...req.body,
            categoryId: Number(req.body.categoryId),
        });

        const asset = await prisma.asset.create({
            data: {
                name: parsed.name,
                symbol: parsed.symbol,
                currency: parsed.currency,
                meta: {
                    sharePrice: parsed.sharePrice,
                    amount: parsed.amount,
                },
                categoryId: parsed.categoryId, // ✅ Int FK
            },
            include: { category: true },
        });

        return res.status(201).json(asset);
    } catch (err: any) {
        console.error("Asset creation error:", err);
        return res.status(400).json({ error: err.errors || err.message });
    }
}
