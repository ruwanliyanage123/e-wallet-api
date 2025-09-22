import { Response } from "express";
import { prisma } from "../../db/client";
import { AuthReq } from "../../middleware/auth";

export async function getMe(req: AuthReq, res: Response) {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user!.userId },
            select: { id: true, email: true, name: true, createdAt: true }
        });
        if (!user) return res.status(404).json({ error: "User not found" });
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch user" });
    }
}

export async function updateUser(req: AuthReq, res: Response) {
    try {
        const { name } = req.body;
        const updated = await prisma.user.update({
            where: { id: req.user!.userId },
            data: { name },
            select: { id: true, email: true, name: true }
        });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: "Failed to update user" });
    }
}
