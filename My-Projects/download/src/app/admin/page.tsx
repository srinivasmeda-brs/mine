
'use client';

import HasAccess from "@/components/auth/HasAccess";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PERMISSIONS, ROLES_CONFIG } from "@/config/rbac";
import { useAuth } from "@/hooks/useAuth";
import { ShieldAlert, Trash2, UserCog } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";

export default function AdminPage() {
  const { user } = useAuth();
  const { toast } = useToast();

  if (!user) return <p>Loading...</p>;

  const handleDeleteUser = () => {
    toast({
      title: "Action: Delete User",
      description: "This is a dummy action. In a real app, this would delete a user.",
      variant: "destructive"
    });
  };

  return (
    <div className="space-y-8">
      <Card className="shadow-md">
        <CardHeader>
           <div className="flex items-center gap-2">
             <UserCog className="h-8 w-8 text-primary" />
            <CardTitle className="text-3xl font-bold">Administrator Panel</CardTitle>
          </div>
          <CardDescription className="text-lg">
            Welcome, {user.name}. You have full administrative privileges.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <p>This page is exclusively for users with the '{ROLES_CONFIG.admin.name}' role. Here you can perform high-level administrative tasks.</p>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Sensitive Actions</CardTitle>
              <CardDescription>Actions available only to administrators.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row gap-4">
              <HasAccess requiredPermission={PERMISSIONS.MANAGE_USERS}>
                <Button variant="destructive" onClick={handleDeleteUser}>
                  <Trash2 className="mr-2 h-4 w-4" /> Delete User (Admin Only)
                </Button>
              </HasAccess>
              <HasAccess requiredRole="admin"> {/* Alternative way to check role */}
                 <Button variant="outline">
                  <ShieldAlert className="mr-2 h-4 w-4" /> System Configuration (Admin Only)
                </Button>
              </HasAccess>
            </CardContent>
          </Card>

          <div>
            <h3 className="text-xl font-semibold mb-2">Your Permissions:</h3>
            <ul className="list-disc list-inside space-y-1 text-sm">
              {ROLES_CONFIG.admin.permissions.map(permission => (
                <li key={permission}>{permission}</li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
       <div className="mt-8">
        <Image 
            src="https://placehold.co/1000x300.png" 
            alt="Admin panel placeholder graphic"
            data-ai-hint="admin dashboard"
            width={1000} 
            height={300} 
            className="rounded-lg shadow-md w-full object-cover" 
          />
      </div>
    </div>
  );
}
