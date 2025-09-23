import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { getAssetsHandler, createAssetHandler } from "./assets.controller";

const router = Router();

// Protect routes with JWT
router.get("/", requireAuth, getAssetsHandler);
router.post("/", requireAuth, createAssetHandler);

export default router;
