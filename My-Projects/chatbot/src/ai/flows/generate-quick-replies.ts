// use server'

/**
 * @fileOverview This file defines a Genkit flow for generating quick reply suggestions based on the conversation context.
 *
 * - generateQuickReplies - A function that generates quick reply suggestions.
 * - GenerateQuickRepliesInput - The input type for the generateQuickReplies function.
 * - GenerateQuickRepliesOutput - The output type for the generateQuickReplies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuickRepliesInputSchema = z.object({
  conversationHistory: z
    .string()
    .describe('The conversation history between the user and the bot.'),
  userMessage: z.string().describe('The latest message from the user.'),
});
export type GenerateQuickRepliesInput = z.infer<
  typeof GenerateQuickRepliesInputSchema
>;

const GenerateQuickRepliesOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('An array of quick reply suggestions.'),
});
export type GenerateQuickRepliesOutput = z.infer<
  typeof GenerateQuickRepliesOutputSchema
>;

export async function generateQuickReplies(
  input: GenerateQuickRepliesInput
): Promise<GenerateQuickRepliesOutput> {
  return generateQuickRepliesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuickRepliesPrompt',
  input: {schema: GenerateQuickRepliesInputSchema},
  output: {schema: GenerateQuickRepliesOutputSchema},
  prompt: `You are a chatbot assistant that suggests quick replies to the user based on the conversation history.

  Given the following conversation history and the user's latest message, suggest three quick replies that the user can choose from.
  These should be appropriate replies given the context of the conversation, and should be short (no more than 5 words).

  Conversation History:
  {{conversationHistory}}

  User's Message:
  {{userMessage}}

  Suggestions:`,
});

const generateQuickRepliesFlow = ai.defineFlow(
  {
    name: 'generateQuickRepliesFlow',
    inputSchema: GenerateQuickRepliesInputSchema,
    outputSchema: GenerateQuickRepliesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
