'use client';

import type { UserRole } from '@/config/rbac';
import { useAccess } from '@/hooks/useAccess';
import React from 'react';

interface HasAccessProps {
  children: React.ReactNode;
  requiredRole?: UserRole | UserRole[];
  requiredPermission?: string;
  fallback?: React.ReactNode; // Optional fallback UI if access is denied
}

const HasAccess: React.FC<HasAccessProps> = ({
  children,
  requiredRole,
  requiredPermission,
  fallback = null,
}) => {
  const { hasRole, hasPermission } = useAccess();

  let canAccess = false;

  if (requiredRole) {
    canAccess = hasRole(requiredRole);
  }

  if (!canAccess && requiredPermission) {
    canAccess = hasPermission(requiredPermission);
  }
  
  // If both are provided, user must satisfy role OR permission.
  // If specific AND logic is needed, it should be handled by composing HasAccess or logic outside.
  // For this example, OR logic is simpler. If role is met, it's enough. If not, check permission.

  return canAccess ? <>{children}</> : <>{fallback}</>;
};

export default HasAccess;
