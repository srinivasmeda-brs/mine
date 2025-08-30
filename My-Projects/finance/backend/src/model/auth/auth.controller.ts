import prisma from "../../config/db";
import { Request, Response } from "express";
import bcrypt from "bcrypt";

export const createUser = async (req: Request, res: Response) => {
  const { username, email, password, roleId, centerId, branchId } = req.body;

  try {
    const role = await prisma.role.findUnique({ where: { id: roleId } });

    if (!role) {
      return res.status(404).json({ message: "Invalid roleId" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        username,
        email,
        password: hashedPassword,
        role: { connect: { id: roleId } },
        ...(centerId && { center: { connect: { id: centerId } } }),
        ...(branchId && { branch: { connect: { id: branchId } } }),
      },
    });

    res.status(201).json(user);
  } catch (error: any) {
    res
      .status(500)
      .json({ message: "Error creating user", error: error.message });
  }
};
