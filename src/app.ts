import express from "express";
import helmet from "helmet";
import cors from "cors";
import { httpLogger } from "./utils/logger";
import { errorHandler } from "./middleware/error";

import authRoutes from "./modules/auth/auth.routes";
// @ts-ignore
import userRoutes from "./modules/users/users.routes";
import categoryRoutes from "./modules/categories/categories.routes";
import assetRoutes from "./modules/assets/assets.routes";
// @ts-ignore
import portfolioRoutes from "./modules/portfolios/portfolios.routes";
import transactionRoutes from "./modules/transactions/transactions.routes";

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(httpLogger);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/assets", assetRoutes);
app.use("/api/portfolios", portfolioRoutes);
app.use("/api/transactions", transactionRoutes);

// Error handler
app.use(errorHandler);

export default app;
