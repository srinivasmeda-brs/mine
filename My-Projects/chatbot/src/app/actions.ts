'use server';

import { generateQuickReplies, type GenerateQuickRepliesInput, type GenerateQuickRepliesOutput } from '@/ai/flows/generate-quick-replies';

export async function getQuickRepliesAction(input: GenerateQuickRepliesInput): Promise<GenerateQuickRepliesOutput> {
  try {
    // console.log("Server Action: Generating quick replies with input:", input);
    const result = await generateQuickReplies(input);
    // console.log("Server Action: Quick replies generated:", result);
    return result;
  } catch (error) {
    console.error("Error in getQuickRepliesAction:", error);
    // It's important to consider how to handle errors.
    // For this UI, returning empty suggestions might be acceptable,
    // or you might want to throw the error to be caught by the client.
    return { suggestions: [] };
  }
}
