import { PrismaClient } from "@prisma/client";
import { PERMISSIONS } from "../src/utils/permission";

const prisma = new PrismaClient();

async function main() {
  const permissionData = Object.entries(PERMISSIONS).map(([name, id]) => ({
    id,
    name,
  }));

  await prisma.permission.createMany({
    data: permissionData,
    skipDuplicates: true,
  });

  const admin = await prisma.role.upsert({
    where: { name: "admin" },
    update: {},
    create: { name: "admin" },
  });

  const branchManager = await prisma.role.upsert({
    where: { name: "branchManager" },
    update: {},
    create: { name: "branchManager" },
  });

  const creditManger = await prisma.role.upsert({
    where: { name: "creditManager" },
    update: {},
    create: { name: "creditManager" },
  });

  const resposinist = await prisma.role.upsert({
    where: { name: "resposinist" },
    update: {},
    create: { name: "resposinist" },
  });

  const tvr = await prisma.role.upsert({
    where: { name: "tvr" },
    update: {},
    create: { name: "tvr" },
  });

  await prisma.rolePermission.createMany({
    data: [
      { roleId: admin.id, permissionId: PERMISSIONS.CREATE_USER },
      { roleId: admin.id, permissionId: PERMISSIONS.VIEW_USER },
      { roleId: admin.id, permissionId: PERMISSIONS.CREATE_LOAN },
      { roleId: admin.id, permissionId: PERMISSIONS.APPROVE_LOAN },
      { roleId: admin.id, permissionId: PERMISSIONS.VIEW_LEDGER },
    ],
    skipDuplicates: true,
  });

  await prisma.rolePermission.createMany({
    data: [
      { roleId: creditManger.id, permissionId: PERMISSIONS.CREATE_USER },
      { roleId: creditManger.id, permissionId: PERMISSIONS.APPROVE_LOAN },
      { roleId: creditManger.id, permissionId: PERMISSIONS.VIEW_USER },
    ],
  });

  await prisma.rolePermission.createMany({
    data: [
      { roleId: branchManager.id, permissionId: PERMISSIONS.CREATE_USER },
      { roleId: branchManager.id, permissionId: PERMISSIONS.VIEW_USER },
    ],
  });

  await prisma.rolePermission.createMany({
    data: [{ roleId: resposinist.id, permissionId: PERMISSIONS.VIEW_USER }],
  });

  await prisma.rolePermission.createMany({
    data: [
      {
        roleId: tvr.id,
        permissionId: PERMISSIONS.COLLECT_PAYMENT,
      },
      {
        roleId: tvr.id,
        permissionId: PERMISSIONS.COLLECTION_AGENT_ACCESS,
      },
    ],
    skipDuplicates: true,
  });

  console.log("Permissions and roles seeded");
}

main().finally(() => prisma.$disconnect());
