// src/app.ts
import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import { json, urlencoded } from "express";

// import { authRoutes } from "./modules/auth/auth.routes";
// import { userRoutes } from "./modules/users/user.routes";
// import { customerRoutes } from "./modules/customers/customer.routes";
// import { loanRoutes } from "./modules/loans/loan.routes";
// import { collectionRoutes } from "./modules/collections/collection.routes";
// import { ledgerRoutes } from "./modules/ledger/ledger.routes";
// import { salaryRoutes } from "./modules/salary/salary.routes";

const app = express();

// Basic Middlewares
app.use(cors());
app.use(helmet());
app.use(json());
app.use(urlencoded({ extended: true }));
app.use(morgan("dev"));

// API Routes
// app.use("/api/auth", authRoutes);
// app.use("/api/users", userRoutes);
// app.use("/api/customers", customerRoutes);
// app.use("/api/loans", loanRoutes);
// app.use("/api/collections", collectionRoutes);
// app.use("/api/ledger", ledgerRoutes);
// app.use("/api/salary", salaryRoutes);

// Health Check
app.get("/api/health", (_, res) => {
  res.status(200).json({ status: "UP" });
});

export default app;
