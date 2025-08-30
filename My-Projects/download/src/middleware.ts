import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { ROUTE_ACCESS_CONFIG, UserRole, DEFAULT_REDIRECT_AUTHENTICATED, DEFAULT_REDIRECT_UNAUTHENTICATED } from '@/config/rbac';

const AUTH_COOKIE_KEY = 'accessally_user_role';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const userRole = request.cookies.get(AUTH_COOKIE_KEY)?.value as UserRole | undefined;

  // Allow static files and Next.js specific paths
  if (pathname.startsWith('/_next/') || pathname.startsWith('/static/') || pathname.includes('.')) {
    return NextResponse.next();
  }

  const isAuthenticated = !!userRole && userRole !== 'guest';

  // Redirect authenticated users from login page to dashboard
  if (pathname === '/login' && isAuthenticated) {
    return NextResponse.redirect(new URL(DEFAULT_REDIRECT_AUTHENTICATED, request.url));
  }

  // Check if the current route is protected
  const requiredRolesForPath = Object.entries(ROUTE_ACCESS_CONFIG).find(([pathPrefix]) => {
    // Exact match or prefix match for routes like /admin/*
    return pathname === pathPrefix || pathname.startsWith(pathPrefix + (pathPrefix.endsWith('/') ? '' : '/'));
  });


  if (requiredRolesForPath) {
    const [, roles] = requiredRolesForPath;
    // If user is not authenticated, redirect to login
    if (!isAuthenticated) {
      const loginUrl = new URL(DEFAULT_REDIRECT_UNAUTHENTICATED, request.url);
      loginUrl.searchParams.set('redirect', pathname); // Optional: add redirect query for post-login
      return NextResponse.redirect(loginUrl);
    }

    // If user is authenticated, check if they have the required role
    if (!userRole || !roles.includes(userRole)) {
      // User does not have access, redirect to an unauthorized page or home
      return NextResponse.redirect(new URL('/unauthorized', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - assets (custom static assets folder if you have one)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|assets).*)',
  ],
};
