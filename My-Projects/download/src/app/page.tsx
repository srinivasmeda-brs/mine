import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_NAME } from "@/config/rbac";
import { CheckCircle, Users, Shield } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center space-y-12">
      <section className="text-center pt-10">
        <h1 className="text-5xl font-bold tracking-tight text-primary sm:text-6xl">
          Welcome to {APP_NAME}
        </h1>
        <p className="mt-6 text-lg leading-8 text-foreground/80">
          A demonstration of robust Role-Based Access Control in Next.js.
          Manage users, protect routes, and control component access with ease.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link href="/dashboard">
            <Button size="lg">Get Started</Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline">
              Login to Explore
            </Button>
          </Link>
        </div>
      </section>

      <section className="w-full max-w-4xl space-y-8">
        <h2 className="text-3xl font-semibold text-center">Core Features</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="items-center">
              <Users className="h-12 w-12 text-accent" />
              <CardTitle className="mt-2">User Authentication</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Secure login with role assignments (Admin, Manager, User).
              </CardDescription>
            </CardContent>
          </Card>
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="items-center">
              <Shield className="h-12 w-12 text-accent" />
              <CardTitle className="mt-2">Access Control</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Route protection and component-level visibility based on roles.
              </CardDescription>
            </CardContent>
          </Card>
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="items-center">
              <CheckCircle className="h-12 w-12 text-accent" />
              <CardTitle className="mt-2">RBAC Reporting</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                AI-powered report generation for roles and permissions.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>
      
      <section className="w-full max-w-4xl">
         <Image 
            src="https://placehold.co/1200x400.png" 
            alt="Abstract representation of security and roles"
            data-ai-hint="security abstract"
            width={1200} 
            height={400} 
            className="rounded-lg shadow-md" 
          />
      </section>
    </div>
  );
}
