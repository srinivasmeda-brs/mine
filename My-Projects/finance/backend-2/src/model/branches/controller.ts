import { BranchServices } from "./services";

import { Request, Response } from "express";

export const BranchController = {
  createBranch: async (req: Request, res: Response) => {
    try {
      const { name } = req.body;
      if (!name) {
        return res.status(400).json({ message: "Branch name is required" });
      }

      const branch = await BranchServices.createBranch(name);
      return res.status(201).json({ message: "Branch is created" });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "Internal Server error" });
    }
  },

  getBranches: async (_req: Request, res: Response) => {
    try {
      const branches = await BranchServices.getBranches();
      return res.status(200).json(branches);
    } catch (error) {
      return res.status(500).json({ message: "Internal Server Error" });
    }
  },
};
