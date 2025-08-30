const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");
const prisma = new PrismaClient();

async function main() {
  await prisma.permission.createMany({
    data: [
      { id: 101, name: "CREATE_PATIENT" },
      { id: 102, name: "READ_PATIENT" },
      { id: 103, name: "UPDATE_PATIENT" },
    ],
    skipDuplicates: true,
  });

  const admin = await prisma.role.upsert({
    where: { name: "admin" },
    update: {},
    create: { name: "admin" },
  });

  const receptionist = await prisma.role.upsert({
    where: { name: "receptionist" },
    update: {},
    create: { name: "receptionist" },
  });

  await prisma.rolePermission.createMany({
    data: [
      { roleId: admin.id, permissionId: 101 },
      { roleId: admin.id, permissionId: 102 },
      { roleId: admin.id, permissionId: 103 },
      { roleId: receptionist.id, permissionId: 102 },
    ],
    skipDuplicates: true,
  });

  const password = await bcrypt.hash("admin123", 10);

  await prisma.user.upsert({
    where: { username: "admin" },
    update: {},
    create: {
      username: "admin",
      password,
      roleId: admin.id,
    },
  });

  console.log("✅ Seed complete");
}

main().finally(() => prisma.$disconnect());
