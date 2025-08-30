
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PERMISSIONS, ROLES_CONFIG } from "@/config/rbac";
import { useAuth } from "@/hooks/useAuth";
import { useAccess } from "@/hooks/useAccess";
import { Briefcase, Edit3 } from "lucide-react";
import Image from "next/image";
import HasAccess from "@/components/auth/HasAccess";
import { useToast } from "@/hooks/use-toast";


export default function ManagerPage() {
  const { user } = useAuth();
  const { hasPermission } = useAccess();
  const { toast } = useToast();


  if (!user) return <p>Loading...</p>;

  const handleEditContent = () => {
     toast({
      title: "Action: Edit Content",
      description: "This is a dummy action for content editing by managers.",
    });
  }

  return (
    <div className="space-y-8">
      <Card className="shadow-md">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Briefcase className="h-8 w-8 text-primary" />
            <CardTitle className="text-3xl font-bold">Manager Dashboard</CardTitle>
          </div>
          <CardDescription className="text-lg">
            Welcome, {user.name}. This area is for users with '{ROLES_CONFIG.manager.name}' or '{ROLES_CONFIG.admin.name}' privileges.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <p>As a manager, you have access to tools for content management and team oversight.</p>
          
          {hasPermission(PERMISSIONS.EDIT_CONTENT) && (
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Content Management</CardTitle>
              </CardHeader>
              <CardContent>
                <Button onClick={handleEditContent}>
                  <Edit3 className="mr-2 h-4 w-4" /> Edit Site Content
                </Button>
              </CardContent>
            </Card>
          )}

          <HasAccess requiredPermission={PERMISSIONS.VIEW_DASHBOARD} fallback={<p>You don't have permission to view recent activity.</p>}>
             <div>
              <h3 className="text-xl font-semibold mb-2">Recent Activity (Manager View)</h3>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>User John Doe updated profile.</li>
                <li>New article "Intro to RBAC" published.</li>
                <li>System maintenance scheduled for tomorrow.</li>
              </ul>
            </div>
          </HasAccess>
        </CardContent>
      </Card>
      <div className="mt-8">
        <Image 
            src="https://placehold.co/1000x300.png" 
            alt="Manager dashboard placeholder graphic"
            data-ai-hint="team collaboration"
            width={1000} 
            height={300} 
            className="rounded-lg shadow-md w-full object-cover" 
          />
      </div>
    </div>
  );
}
