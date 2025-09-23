import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../../utils/prisma";
import { registerSchema, loginSchema } from "./auth.schema";

export async function registerHandler(req: Request, res: Response) {
    try {
        const parsed = registerSchema.parse(req.body);

        const existingUser = await prisma.user.findUnique({
            where: { email: parsed.email },
        });

        if (existingUser) {
            return res.status(400).json({ error: "User already exists" });
        }

        const hash = await bcrypt.hash(parsed.password, 10);

        const user = await prisma.user.create({
            data: {
                email: parsed.email,
                passwordHash: hash,
                name: parsed.name,
            },
        });

        return res
            .status(201)
            .json({ id: user.id, email: user.email, name: user.name });
    } catch (err: any) {
        return res.status(400).json({ error: err.errors || err.message });
    }
}

export async function loginHandler(req: Request, res: Response) {
    try {
        const parsed = loginSchema.parse(req.body);

        const user = await prisma.user.findUnique({
            where: { email: parsed.email },
        });

        if (!user) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        const valid = await bcrypt.compare(parsed.password, user.passwordHash);
        if (!valid) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        const token = jwt.sign(
            { sub: user.id, email: user.email },
            process.env.JWT_SECRET || "supersecret",
            { expiresIn: "7d" }
        );

        return res.json({
            token,
            user: { id: user.id, email: user.email, name: user.name },
        });
    } catch (err: any) {
        return res.status(400).json({ error: err.errors || err.message });
    }
}
