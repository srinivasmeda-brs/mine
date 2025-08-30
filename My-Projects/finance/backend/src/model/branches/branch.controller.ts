import { Request, Response } from "express";
import { BranchServices } from "./branch.services";

export const BranchControllers = {
  create: async (req: Request, res: Response) => {
    const { name, location } = req.body;
    const branch = await BranchServices.createBranch({ name, location });
    if (!branch) {
      return res.this.status(404).json({ message: "Branch not found" });
    }
    res.json(branch);
  },
};
