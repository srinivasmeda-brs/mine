import { Router } from "express";

import { BranchController } from "./controller";

const router = Router();

router.post("/create", BranchController.createBranch);

router.get("/list", BranchController.getBranches);

export default router;
