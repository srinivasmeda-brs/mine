import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import prisma from "./config/db";

const PORT = process.env.PORT || 4000;

async function startServer() {
  try {
    await prisma.$connect();
      console.log("✅ Connected to PostgreSQL via Prisma");

    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to connect to DB:", error);
    process.exit(1);
  }
}

startServer();
