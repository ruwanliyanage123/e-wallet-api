import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
    const header = req.headers["authorization"];

    if (!header) {
        return res.status(401).json({ error: "No token provided" });
    }

    const [scheme, token] = header.split(" ");
    if (scheme !== "Bearer" || !token) {
        return res.status(401).json({ error: "Invalid token format" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "supersecret");
        (req as any).user = decoded; // attach user info
        next();
    } catch (err) {
        return res.status(401).json({ error: "Invalid token" });
    }
}
