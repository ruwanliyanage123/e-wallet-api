import { Response } from "express";
import { prisma } from "../../db/client";
import { AuthReq } from "../../middleware/auth";

export async function myPortfolios(req: AuthReq, res: Response) {
    const portfolios = await prisma.portfolio.findMany({
        where: { ownerId: req.user!.userId },
    });
    res.json(portfolios);
}

export async function createPortfolio(req: AuthReq, res: Response) {
    const p = await prisma.portfolio.create({
        data: { name: req.body.name, ownerId: req.user!.userId },
    });
    res.status(201).json(p);
}
