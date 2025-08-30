import type { UserRole } from '@/config/rbac';

export interface User {
  id: string;
  name: string;
  role: UserRole;
}
