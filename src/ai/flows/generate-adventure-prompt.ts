'use server';

/**
 * @fileOverview Adventure prompt generation flow.
 *
 * This file defines a Genkit flow for generating adventure prompts based on
 * user-selected genre and length.
 *
 * @exports generateAdventurePrompt - The function to generate adventure prompts.
 * @exports GenerateAdventurePromptInput - The input type for the generateAdventurePrompt function.
 * @exports GenerateAdventurePromptOutput - The output type for the generateAdventurePrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAdventurePromptInputSchema = z.object({
  genre: z
    .string()
    .describe('The genre of the adventure prompt (e.g., fantasy, sci-fi, horror).'),
  length: z
    .enum(['short', 'medium', 'long'])
    .describe('The desired length of the adventure prompt.'),
});
export type GenerateAdventurePromptInput = z.infer<typeof GenerateAdventurePromptInputSchema>;

const GenerateAdventurePromptOutputSchema = z.object({
  prompt: z.string().describe('The generated adventure prompt.'),
});
export type GenerateAdventurePromptOutput = z.infer<typeof GenerateAdventurePromptOutputSchema>;

export async function generateAdventurePrompt(
  input: GenerateAdventurePromptInput
): Promise<GenerateAdventurePromptOutput> {
  return generateAdventurePromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAdventurePromptPrompt',
  input: {schema: GenerateAdventurePromptInputSchema},
  output: {schema: GenerateAdventurePromptOutputSchema},
  prompt: `You are an adventure prompt generator. You will generate a unique adventure prompt based on the selected genre and length.

  Genre: {{{genre}}}
  Length: {{{length}}}

  Here is your adventure prompt:
  `,
});

const generateAdventurePromptFlow = ai.defineFlow(
  {
    name: 'generateAdventurePromptFlow',
    inputSchema: GenerateAdventurePromptInputSchema,
    outputSchema: GenerateAdventurePromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
