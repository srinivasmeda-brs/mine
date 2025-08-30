import prisma from "../../config/db";

export const BranchServices = {
  createBranch: async (name: string) => {
    return prisma.branch.create({
      data: { name },
    });
  },

  getBranches: async () => {
    return prisma.branch.findMany({
      include: { centers: false },
    });
  },
};
