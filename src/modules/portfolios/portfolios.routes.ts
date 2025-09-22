import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { validate } from "../../middleware/validate";
// @ts-ignore
import { createPortfolioSchema } from "./portfolios.schemas";
import { createPortfolio, myPortfolios } from "./portfolios.controller";

const router = Router();
router.get("/", requireAuth, myPortfolios);
router.post("/", requireAuth, validate(createPortfolioSchema), createPortfolio);
export default router;
