// src/modules/categories/categories.routes.ts
import { Router } from "express";
import { prisma } from "../../db/client";
import { requireAuth } from "../../middleware/auth";

const router = Router();

router.get("/", requireAuth, async (req, res) => {
    const categories = await prisma.category.findMany();
    res.json(categories);
});

export default router;
