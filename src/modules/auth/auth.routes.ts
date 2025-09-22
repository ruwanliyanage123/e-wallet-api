import { Router } from "express";
import { validate } from "../../middleware/validate";
// @ts-ignore
import { authLimiter } from "../../middleware/rateLimit";
import { login, register } from "./auth.controller";
// @ts-ignore
import { loginSchema, registerSchema } from "./auth.schemas";

const router = Router();
router.post("/register", authLimiter, validate(registerSchema), register);
router.post("/login", authLimiter, validate(loginSchema), login);
export default router;
