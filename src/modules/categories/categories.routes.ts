import { Router } from "express";
import { prisma } from "../../db/client";
const router = Router();

router.get("/", async (_req, res) => {
    const categories = await prisma.category.findMany({ orderBy: { id: "asc" } });
    res.json(categories);
});

export default router;
