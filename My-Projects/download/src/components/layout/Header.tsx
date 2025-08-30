
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { LogIn, LogOut, ShieldCheck, UserCog, Briefcase, LayoutDashboard, HomeIcon } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useAccess } from '@/hooks/useAccess';
import { APP_NAME, LOGO_SVG, PERMISSIONS } from '@/config/rbac';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const NavLink: React.FC<{ href: string; children: React.ReactNode; icon?: React.ReactNode }> = ({ href, children, icon }) => {
  const pathname = usePathname();
  const isActive = pathname === href;
  return (
    <Link href={href} passHref>
      <Button variant={isActive ? 'secondary' : 'ghost'} className="justify-start gap-2">
        {icon}
        {children}
      </Button>
    </Link>
  );
};

export default function Header() {
  const { user, isAuthenticated, logout, isLoading } = useAuth();
  const { hasPermission } = useAccess();
  const pathname = usePathname(); // Get current pathname

  if (isLoading) {
    return (
      <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2 text-lg font-semibold text-primary">
             <div dangerouslySetInnerHTML={{ __html: LOGO_SVG }} />
            <span>{APP_NAME}</span>
          </div>
          <div className="h-8 w-20 animate-pulse rounded-md bg-muted"></div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-primary hover:text-primary/90 transition-colors">
          <div dangerouslySetInnerHTML={{ __html: LOGO_SVG }} />
          <span>{APP_NAME}</span>
        </Link>
        
        <nav className="hidden items-center gap-2 md:flex">
          <NavLink href="/" icon={<HomeIcon size={16} />}>Home</NavLink>
          {isAuthenticated && <NavLink href="/dashboard" icon={<LayoutDashboard size={16} />}>Dashboard</NavLink>}
          {hasPermission(PERMISSIONS.VIEW_MANAGER_PAGE) && (
            <NavLink 
              href="/manager" 
              icon={<Briefcase size={16} />} // Always show Briefcase icon
            >
              Manager
            </NavLink>
          )}
          {hasPermission(PERMISSIONS.VIEW_ADMIN_PAGE) && (
            <NavLink 
              href="/admin" 
              icon={<UserCog size={16} />} // Always show UserCog icon
            >
              Admin
            </NavLink>
          )}
          {hasPermission(PERMISSIONS.GENERATE_RBAC_REPORT) && <NavLink href="/rbac-report" icon={<ShieldCheck size={16} />}>RBAC Report</NavLink>}
        </nav>

        <div>
          {isAuthenticated && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={`https://placehold.co/100x100.png?text=${user.name.charAt(0)}`} alt={user.name} data-ai-hint="profile avatar" />
                    <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link href="/login" passHref>
              <Button>
                <LogIn className="mr-2 h-4 w-4" /> Login
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
