import { Router } from "express";
import { validate } from "../../middleware/validate";
import { createAssetSchema } from "./assets.schemas";
import { createAsset, listAssets } from "./assets.controller";
import { requireAuth } from "../../middleware/auth";

const router = Router();
router.get("/", requireAuth, listAssets);
router.post("/", requireAuth, validate(createAssetSchema), createAsset);
export default router;
