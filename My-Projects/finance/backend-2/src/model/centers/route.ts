import { CenterController } from "./controller";

import { Router } from "express";
import { CenterServices } from "./service";

const router = Router();

router.post("/create", CenterController.createCenter);

router.get("/list", CenterServices.getCenters);

export default router;
