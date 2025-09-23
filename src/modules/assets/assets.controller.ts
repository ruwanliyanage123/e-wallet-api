import { Response } from "express";
import { prisma } from "../../db/client";
import { AuthReq } from "../../middleware/auth";

export async function getAssets(req: AuthReq, res: Response) {
    const assets = await prisma.asset.findMany({
        include: { category: true },
    });
    res.json(assets);
}

export async function createAsset(req: AuthReq, res: Response) {
    const { name, symbol, categoryId, currency, sharePrice, amount } = req.body;

    const asset = await prisma.asset.create({
        data: { name, symbol, categoryId, currency, sharePrice, amount },
    });

    res.status(201).json(asset);
}
