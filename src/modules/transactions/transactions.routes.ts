import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { validate } from "../../middleware/validate";
import { createHoldingSchema, createTransactionSchema } from "./transactions.schemas";
import { createHolding, listHoldings, createTransaction, listTransactions } from "./transactions.controller";

const router = Router();

router.get("/holdings", requireAuth, listHoldings);
router.post("/holdings", requireAuth, validate(createHoldingSchema), createHolding);

router.get("/", requireAuth, listTransactions);
router.post("/", requireAuth, validate(createTransactionSchema), createTransaction);

export default router;
