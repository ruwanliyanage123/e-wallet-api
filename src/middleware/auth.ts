import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

export interface AuthReq extends Request {
    user?: { userId: string };
}

export function requireAuth(req: AuthReq, res: Response, next: NextFunction) {
    const hdr = req.headers.authorization;
    if (!hdr?.startsWith("Bearer ")) return res.status(401).json({ error: "Unauthorized" });
    try {
        const token = hdr.split(" ")[1];
        const payload = jwt.verify(token, env.jwtSecret) as { userId: string };
        req.user = { userId: payload.userId };
        next();
    } catch {
        res.status(401).json({ error: "Invalid token" });
    }
}
