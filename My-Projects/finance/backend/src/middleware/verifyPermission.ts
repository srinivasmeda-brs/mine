import { Request, Response, NextFunction } from "express";
import prisma from "../config/db";

export const verifyPermission = (permissionCode: number) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Not Authenticated" });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        role: {
          include: {
            rolePermissions: true,
          },
        },
      },
    });

    const hasPermission = user?.role?.rolePermissions.some(
      (rp) => rp.permissionId === permissionCode
    );

    if (!hasPermission) {
      return res.status(403).json({ message: "Permission Denied" });
    }

    next();
  };
};
