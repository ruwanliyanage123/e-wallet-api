import { Router } from "express";
import { registerHandler, loginHandler } from "./auth.controller";

const router = Router();

// Register route
router.post("/register", registerHandler);

// Login route
router.post("/login", loginHandler);

export default router;
