'use client';

import { useAuth } from './useAuth';
import { ROLES_CONFIG, UserRole } from '@/config/rbac';

export function useAccess() {
  const { user, isAuthenticated } = useAuth();

  const hasRole = (requiredRoles: UserRole | UserRole[]): boolean => {
    if (!isAuthenticated || !user || !user.role) return false;
    const rolesToCheck = Array.isArray(requiredRoles) ? requiredRoles : [requiredRoles];
    return rolesToCheck.includes(user.role);
  };

  const hasPermission = (requiredPermission: string): boolean => {
    if (!isAuthenticated || !user || !user.role) return false;
    const userRoleConfig = ROLES_CONFIG[user.role];
    return userRoleConfig?.permissions.includes(requiredPermission) || false;
  };

  return { user, isAuthenticated, hasRole, hasPermission };
}
