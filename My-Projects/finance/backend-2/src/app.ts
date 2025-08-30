import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import branchRoutes from "./model/branches/route";
import centerRoutes from "./model/centers/route";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/branches", branchRoutes);
app.use("/api/center", centerRoutes);

export default app;
