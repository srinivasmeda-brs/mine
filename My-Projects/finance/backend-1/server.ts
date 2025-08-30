import app from "./app";

import prisma from "./src/config/db";

const PORT = 4001;
async function startServer() {
  try {
    await prisma.$connect();
    console.log("connected to postgraysql via prisma");

    app.listen(PORT, () => {
      console.log("connected the server" + `${PORT}`);
    });
  } catch (error) {
    console.log("failed to connect DB:", error);
    process.exit();
  }
}

startServer();
