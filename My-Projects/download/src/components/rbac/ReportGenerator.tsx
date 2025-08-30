'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { generateRbacReport, type GenerateRbacReportOutput } from '@/ai/flows/generate-rbac-report';
import { Loader2, Download, AlertTriangle } from 'lucide-react';

export default function ReportGenerator() {
  const [report, setReport] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGenerateReport = async () => {
    setIsLoading(true);
    setError(null);
    setReport(null);
    try {
      // Input for generateRbacReport is currently empty object
      const result: GenerateRbacReportOutput = await generateRbacReport({});
      setReport(result.report);
      toast({
        title: 'Report Generated',
        description: 'RBAC summary report has been successfully generated.',
      });
    } catch (e) {
      console.error('Failed to generate report:', e);
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Failed to generate report: ${errorMessage}`);
      toast({
        title: 'Error Generating Report',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadReport = () => {
    if (!report) return;
    const blob = new Blob([report], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'rbac_report.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast({ title: 'Report Downloaded', description: 'The RBAC report has been downloaded.' });
  };


  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl">Generate RBAC Report</CardTitle>
        <CardDescription>
          Create a comprehensive summary of user roles and associated permissions using AI.
          This helps in auditing and understanding access levels within the system.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Button onClick={handleGenerateReport} disabled={isLoading} className="w-full sm:w-auto">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            'Generate Report with AI'
          )}
        </Button>

        {error && (
          <div className="mt-4 rounded-md border border-destructive bg-destructive/10 p-4 text-destructive">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              <p className="font-semibold">Error</p>
            </div>
            <p className="text-sm mt-1">{error}</p>
          </div>
        )}

        {report && (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Generated Report:</h3>
            <Textarea
              value={report}
              readOnly
              rows={15}
              className="w-full rounded-md border bg-muted/30 p-3 font-mono text-sm"
              placeholder="Report content will appear here..."
            />
            <Button onClick={handleDownloadReport} variant="outline" className="w-full sm:w-auto">
              <Download className="mr-2 h-4 w-4" />
              Download Report
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
