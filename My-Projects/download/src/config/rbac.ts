export type UserRole = 'admin' | 'manager' | 'user' | 'guest';

export interface RoleConfig {
  name: string;
  permissions: string[];
  icon?: React.ComponentType<{ className?: string }>; // For potential UI display
}

// Example permissions (can be more granular)
export const PERMISSIONS = {
  VIEW_DASHBOARD: 'view_dashboard',
  VIEW_ADMIN_PAGE: 'view_admin_page',
  VIEW_MANAGER_PAGE: 'view_manager_page',
  MANAGE_USERS: 'manage_users', // e.g., for a button only admins see
  GENERATE_RBAC_REPORT: 'generate_rbac_report',
  EDIT_CONTENT: 'edit_content',
};

export const ROLES_CONFIG: Record<UserRole, RoleConfig> = {
  guest: {
    name: 'Guest',
    permissions: [],
  },
  user: {
    name: 'User',
    permissions: [PERMISSIONS.VIEW_DASHBOARD],
  },
  manager: {
    name: 'Manager',
    permissions: [
      PERMISSIONS.VIEW_DASHBOARD,
      PERMISSIONS.VIEW_MANAGER_PAGE,
      PERMISSIONS.EDIT_CONTENT,
    ],
  },
  admin: {
    name: 'Administrator',
    permissions: [
      PERMISSIONS.VIEW_DASHBOARD,
      PERMISSIONS.VIEW_ADMIN_PAGE,
      PERMISSIONS.VIEW_MANAGER_PAGE,
      PERMISSIONS.MANAGE_USERS,
      PERMISSIONS.GENERATE_RBAC_REPORT,
      PERMISSIONS.EDIT_CONTENT,
    ],
  },
};

// Defines which roles can access specific paths.
// Middleware will use this.
export const ROUTE_ACCESS_CONFIG: Record<string, UserRole[]> = {
  '/dashboard': ['user', 'manager', 'admin'],
  '/manager': ['manager', 'admin'],
  '/admin': ['admin'],
  '/rbac-report': ['admin'],
  // Public routes like '/' or '/login' don't need to be listed here
};

export const APP_NAME = "AccessAlly";
export const LOGO_SVG = `<svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" rx="20" fill="hsl(var(--primary))"/>
<path d="M30 75V25H42.5L55 45L67.5 25H80V75H67.5V45L55 65L42.5 45V75H30Z" fill="hsl(var(--primary-foreground))"/>
</svg>`;

export const DEFAULT_REDIRECT_AUTHENTICATED = '/dashboard';
export const DEFAULT_REDIRECT_UNAUTHENTICATED = '/login';
