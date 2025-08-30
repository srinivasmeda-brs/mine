import app from "./app";
import prisma from "./config/db";

const PORT = 4000;

async function StartServer() {
  try {
    await prisma.$connect();
    console.log("db connected");

    app.listen(PORT, () => {
      console.log(`server runnig at on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.log(`db error ${err}`);
    process.exit(1);
  }
}

StartServer();
