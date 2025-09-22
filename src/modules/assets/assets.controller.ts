import { Request, Response } from "express";
import { prisma } from "../../db/client";

export async function listAssets(_req: Request, res: Response) {
    const assets = await prisma.asset.findMany({ include: { category: true } });
    res.json(assets);
}

export async function createAsset(req: Request, res: Response) {
    const { name, symbol, categoryId, currency, meta } = req.body;
    const asset = await prisma.asset.create({
        data: { name, symbol, categoryId, currency, meta }
    });
    res.status(201).json(asset);
}
