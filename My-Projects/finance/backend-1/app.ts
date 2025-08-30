import express from "express";
import cors from "cors";
import helmet from "helmet";
import { json, urlencoded } from "express";
import morgan from "morgan";

const app = express();

app.use(cors());

app.use(helmet());

app.use(json());

app.use(urlencoded({ extended: true }));

app.use(morgan());

app.get("/s", (req, res) => {
  res.status(200).json()({ stauts: "welcome to srinivas" });
});

export default app;
