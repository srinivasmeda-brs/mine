import ReportGenerator from '@/components/rbac/ReportGenerator';
import { ShieldCheck } from 'lucide-react';

export default function RbacReportPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <ShieldCheck className="h-10 w-10 text-primary" />
        <h1 className="text-4xl font-bold">RBAC Permissions Report</h1>
      </div>
      <p className="text-lg text-muted-foreground">
        Utilize our AI-powered tool to generate a detailed report on roles and permissions within AccessAlly.
        This report provides insights into the access control structure, enhancing transparency and security auditing.
      </p>
      <ReportGenerator />
    </div>
  );
}
