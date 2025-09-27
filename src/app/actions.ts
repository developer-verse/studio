'use server';

import { z } from 'zod';
import {
  generateAdventurePrompt,
  type GenerateAdventurePromptOutput,
} from '@/ai/flows/generate-adventure-prompt';

const adventureSchema = z.object({
  genre: z.string().min(1, 'Genre is required.'),
  length: z.enum(['short', 'medium', 'long']),
});

export async function createAdventure(formData: FormData): Promise<{
  id: string;
  prompt: string;
  genre: string;
  length: 'short' | 'medium' | 'long';
}> {
  const validatedFields = adventureSchema.safeParse({
    genre: formData.get('genre'),
    length: formData.get('length'),
  });

  if (!validatedFields.success) {
    throw new Error('Invalid input. Please check the form and try again.');
  }

  const { genre, length } = validatedFields.data;

  try {
    const result: GenerateAdventurePromptOutput = await generateAdventurePrompt({ genre, length });
    if (!result.prompt) {
      throw new Error('The AI did not return a prompt. Please try again.');
    }
    return {
      id: crypto.randomUUID(),
      prompt: result.prompt,
      genre,
      length,
    };
  } catch (error) {
    console.error('Error generating adventure:', error);
    throw new Error('Failed to generate adventure. The model might be unavailable.');
  }
}
