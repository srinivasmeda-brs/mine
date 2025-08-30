const prisma = require("../prisma/client");

const verifyPermission = (requiredPermissionId) => {
  return async (req, res, next) => {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        role: {
          select: {
            rolePermissions: {
              select: { permissionId: true },
            },
          },
        },
      },
    });

    const permissionIds = user.role.rolePermissions.map(
      
      (rp) => rp.permissionId
    );

    if (!permissionIds.includes(requiredPermissionId)) {
      return res.status(403).json({ error: "Permission denied" });
    }

    next();
  };
};

module.exports = verifyPermission;
