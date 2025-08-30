// src/ai/flows/generate-rbac-report.ts
'use server';

/**
 * @fileOverview Generates a report summarizing user roles and associated permissions.
 *
 * - generateRbacReport - A function that generates the RBAC report.
 * - GenerateRbacReportInput - The input type for the generateRbacReport function (currently empty).
 * - GenerateRbacReportOutput - The return type for the generateRbacReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRbacReportInputSchema = z.object({});
export type GenerateRbacReportInput = z.infer<typeof GenerateRbacReportInputSchema>;

const GenerateRbacReportOutputSchema = z.object({
  report: z.string().describe('A comprehensive report summarizing user roles and associated permissions.'),
});
export type GenerateRbacReportOutput = z.infer<typeof GenerateRbacReportOutputSchema>;

export async function generateRbacReport(input: GenerateRbacReportInput): Promise<GenerateRbacReportOutput> {
  return generateRbacReportFlow(input);
}

const generateRbacReportPrompt = ai.definePrompt({
  name: 'generateRbacReportPrompt',
  input: {schema: GenerateRbacReportInputSchema},
  output: {schema: GenerateRbacReportOutputSchema},
  prompt: `You are an expert in access control and role-based access control (RBAC) systems.
  Your task is to generate a comprehensive report summarizing user roles and their associated permissions.

  Consider the following roles: admin, manager, and user.

  Include a summary of each role and its permissions. Act as a tool, and reason whether or not including permission details increases or reduces transparency.

  The report should be well-formatted and easy to understand.
  `,
});

const generateRbacReportFlow = ai.defineFlow(
  {
    name: 'generateRbacReportFlow',
    inputSchema: GenerateRbacReportInputSchema,
    outputSchema: GenerateRbacReportOutputSchema,
  },
  async input => {
    const {output} = await generateRbacReportPrompt(input);
    return output!;
  }
);
