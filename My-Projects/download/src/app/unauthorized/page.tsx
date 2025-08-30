import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";
import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <div className="flex min-h-[calc(100vh-15rem)] flex-col items-center justify-center text-center">
      <Card className="w-full max-w-md shadow-xl p-4">
        <CardHeader>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 text-destructive mb-4">
            <AlertTriangle size={32} />
          </div>
          <CardTitle className="text-3xl font-bold text-destructive">Access Denied</CardTitle>
          <CardDescription className="text-lg mt-2">
            You do not have the necessary permissions to access this page.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-muted-foreground">
            If you believe this is an error, please contact your system administrator.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <Button className="w-full sm:w-auto">Go to Dashboard</Button>
            </Link>
            <Link href="/">
              <Button variant="outline" className="w-full sm:w-auto">Go to Homepage</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
