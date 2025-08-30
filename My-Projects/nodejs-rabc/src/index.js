const express = require("express");
const dotenv = require("dotenv").config();
const dbConnect = require("./config/dbConnect");
const authRoute = require("./routes/authRoute");
const userRoute = require("./routes/userRoute");
const branchRoute = require("./routes/branchRoute");

dbConnect();

const app = express();

//middleware
app.use(express.json());

const PORT = process.env.PORT || 7002;

app.use("/api/auth", authRoute);
app.use("/api/user", userRoute);
app.use("/api/", branchRoute);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
