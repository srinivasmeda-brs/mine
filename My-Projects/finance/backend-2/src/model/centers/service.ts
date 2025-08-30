import prisma from "../../config/db";

export const CenterServices = {
  createCenter: async (name: String, branchId: String) => {
    return prisma.center.create({
      data: { name, branchId },
    });
  },

  getCenters: async () => {
    return prisma.center.findMany();
  },
};
