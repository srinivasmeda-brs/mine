import prisma from "../../config/db";

export const BranchServices = {
  createBranch: async (data: { name; location }) => {
    return prisma.branch.create({
      data,
    });
  },
  
};
