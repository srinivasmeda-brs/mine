import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono'; // Import GeistMono for consistency if used later
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/Header';
import { APP_NAME } from '@/config/rbac';

// Note: GeistSans from 'geist/font/sans' is used directly.
// The `variable` property is available on the imported `GeistSans` object.

// If you need a mono font, you can use GeistMono.variable.
// For example, you might add it to the body className:
// className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}

export const metadata: Metadata = {
  title: APP_NAME,
  description: 'Role-Based Access Control example application by Firebase Studio',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${GeistSans.variable} antialiased`}>
        <AuthProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-8 md:px-6">
              {children}
            </main>
            <footer className="py-6 md:px-6 md:py-8 border-t">
              <div className="container mx-auto text-center text-sm text-muted-foreground">
                © {new Date().getFullYear()} {APP_NAME}. All rights reserved.
              </div>
            </footer>
          </div>
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
