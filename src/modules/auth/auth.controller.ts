import { Request, Response } from "express";
import { prisma } from "../../db/client";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import { env } from "../../config/env";

export async function register(req: Request, res: Response) {
    const { email, password, name } = req.body;
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) return res.status(409).json({ error: "Email already in use" });

    const passwordHash = await argon2.hash(password);
    const user = await prisma.user.create({ data: { email, passwordHash, name } });

    const token = jwt.sign({ userId: user.id }, env.jwtSecret, { expiresIn: "7d" });
    res.status(201).json({ token, user: { id: user.id, email: user.email, name: user.name } });
}

export async function login(req: Request, res: Response) {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await argon2.verify(user.passwordHash, password))) {
        return res.status(401).json({ error: "Invalid credentials" });
    }
    const token = jwt.sign({ userId: user.id }, env.jwtSecret, { expiresIn: "7d" });
    res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
}
