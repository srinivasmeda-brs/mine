'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { ROLES_CONFIG } from "@/config/rbac";
import { Activity, CheckSquare, Clock } from "lucide-react";
import Image from "next/image";

export default function DashboardPage() {
  const { user } = useAuth();

  if (!user) {
    return (
       <div className="flex flex-col items-center justify-center space-y-4">
        <p className="text-lg">Loading user data or not authenticated...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary">Welcome to Your Dashboard, {user.name}!</CardTitle>
          <CardDescription className="text-lg">
            You are logged in as: <span className="font-semibold text-accent">{ROLES_CONFIG[user.role].name}</span>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>This is your central hub for AccessAlly. From here, you can navigate to different sections based on your role and permissions.</p>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="bg-background/50 hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Your Role</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-accent">{ROLES_CONFIG[user.role].name}</div>
                <p className="text-xs text-muted-foreground">
                  Current access level
                </p>
              </CardContent>
            </Card>
             <Card className="bg-background/50 hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Permissions</CardTitle>
                <CheckSquare className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{ROLES_CONFIG[user.role].permissions.length}</div>
                <p className="text-xs text-muted-foreground">
                  Granted capabilities
                </p>
              </CardContent>
            </Card>
             <Card className="bg-background/50 hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Last Login (Simulated)</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{new Date().toLocaleTimeString()}</div>
                <p className="text-xs text-muted-foreground">
                  {new Date().toLocaleDateString()}
                </p>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
      <div className="mt-8">
        <Image 
            src="https://placehold.co/1000x300.png" 
            alt="Dashboard placeholder graphic"
            data-ai-hint="dashboard analytics"
            width={1000} 
            height={300} 
            className="rounded-lg shadow-md w-full object-cover" 
          />
      </div>
    </div>
  );
}
