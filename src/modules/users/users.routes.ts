import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { getMe, updateUser } from "./users.controller";
import { validate } from "../../middleware/validate";
import { updateUserSchema } from "./users.schemas";

const router = Router();

// Get current user (requires JWT)
router.get("/me", requireAuth, getMe);

// Update user profile (requires JWT)
router.put("/me", requireAuth, validate(updateUserSchema), updateUser);

export default router;
