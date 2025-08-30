import { CenterServices } from "./service";
import { Request, Response } from "express";

export const CenterController = {
  createCenter: async (req: Request, res: Response) => {
    const { name, branchId } = req.body;
    if (!name && !branchId) {
      return res.status(400).json({ message: "name and BranchId required" });
    }

    const center = await CenterServices.createCenter(name, branchId);
    return res.status(201).json({ message: "Center Created" });
  },

  getCenters: async (_req: Request, res: Response) => {
    const centeres = await CenterServices.getCenters();
  },
};
