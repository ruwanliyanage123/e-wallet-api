import { Request, Response } from "express";
import { prisma } from "../../db/client";

export async function createHolding(req: Request, res: Response) {
    const { portfolioId, assetId, quantity, avgPrice } = req.body;
    const holding = await prisma.assetHolding.create({
        data: { portfolioId, assetId, quantity, avgPrice },
        include: { asset: true },
    });
    res.status(201).json(holding);
}

export async function listHoldings(req: Request, res: Response) {
    const { portfolioId } = req.query as { portfolioId: string };
    const holdings = await prisma.assetHolding.findMany({
        where: { portfolioId },
        include: { asset: { include: { category: true } } },
    });
    res.json(holdings);
}

export async function createTransaction(req: Request, res: Response) {
    const { holdingId, type, quantity, price, amount, occurredAt, note } = req.body;
    const tx = await prisma.transaction.create({
        data: { holdingId, type, quantity, price, amount, occurredAt: occurredAt ? new Date(occurredAt) : undefined, note },
    });

    // Update holding (simple average cost logic for BUY/SELL)
    if (type === "BUY" && quantity && price) {
        await prisma.$executeRawUnsafe(`
      UPDATE "AssetHolding"
      SET "avgPrice" = (
        (("avgPrice" * "quantity") + (${price} * ${quantity})) / ("quantity" + ${quantity})
      ),
      "quantity" = "quantity" + ${quantity}
      WHERE id='${holdingId}'
    `);
    }
    if (type === "SELL" && quantity && price) {
        await prisma.assetHolding.update({
            where: { id: holdingId },
            data: { quantity: { decrement: quantity } },
        });
    }

    res.status(201).json(tx);
}

export async function listTransactions(req: Request, res: Response) {
    const { holdingId } = req.query as { holdingId: string };
    const txs = await prisma.transaction.findMany({
        where: { holdingId },
        orderBy: { occurredAt: "desc" },
    });
    res.json(txs);
}
