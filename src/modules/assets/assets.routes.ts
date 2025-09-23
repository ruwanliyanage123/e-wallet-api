import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { getAssets, createAsset } from "./assets.controller";
import { validate } from "../../middleware/validate";
import { createAssetSchema } from "./assets.schemas";

const router = Router();

router.get("/", requireAuth, getAssets);
router.post("/", requireAuth, validate(createAssetSchema), createAsset);

export default router;
