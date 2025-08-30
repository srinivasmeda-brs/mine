'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useAuth } from '@/hooks/useAuth';
import type { UserRole } from '@/config/rbac';
import { ROLES_CONFIG } from '@/config/rbac';
import { useToast } from '@/hooks/use-toast';
import { Shield, UserCheck, User as UserIcon, LogIn } from 'lucide-react';

const roleIcons: Record<Exclude<UserRole, 'guest'>, React.ReactNode> = {
  admin: <Shield className="h-5 w-5 text-primary" />,
  manager: <UserCheck className="h-5 w-5 text-primary" />,
  user: <UserIcon className="h-5 w-5 text-primary" />,
};

export default function LoginForm() {
  const [selectedRole, setSelectedRole] = useState<UserRole>('user');
  const { login, isLoading } = useAuth();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole || selectedRole === 'guest') {
      toast({
        title: "Login Error",
        description: "Please select a valid role to log in.",
        variant: "destructive",
      });
      return;
    }
    login(selectedRole);
    toast({
      title: "Login Successful",
      description: `You are now logged in as ${ROLES_CONFIG[selectedRole].name}.`,
    });
  };

  const availableRoles = (Object.keys(ROLES_CONFIG) as UserRole[]).filter(role => role !== 'guest');

  return (
    <Card className="w-full max-w-md shadow-xl">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          <LogIn size={32} />
        </div>
        <CardTitle className="text-2xl font-bold">Sign In to AccessAlly</CardTitle>
        <CardDescription>Select your role to proceed.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleLogin} className="space-y-6">
          <RadioGroup
            value={selectedRole}
            onValueChange={(value) => setSelectedRole(value as UserRole)}
            className="space-y-3"
          >
            {availableRoles.map((role) => (
              <Label
                key={role}
                htmlFor={role}
                className={`flex items-center space-x-3 rounded-md border p-4 transition-all hover:bg-accent/50 cursor-pointer ${selectedRole === role ? 'border-primary ring-2 ring-primary bg-primary/5' : 'border-border'}`}
              >
                <RadioGroupItem value={role} id={role} className="text-primary focus:ring-primary" />
                <div className="flex items-center gap-2">
                  {roleIcons[role as Exclude<UserRole, 'guest'>]}
                  <span className="font-medium">{ROLES_CONFIG[role].name}</span>
                </div>
              </Label>
            ))}
          </RadioGroup>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'Logging in...' : 'Login'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
