'use server';
/**
 * @fileOverview A reactive messaging AI agent for generating personalized messages after a user wins a spin.
 *
 * - reactiveMessage - A function that generates a short, personalized message from the model after a user wins a spin.
 * - ReactiveMessageInput - The input type for the reactiveMessage function.
 * - ReactiveMessageOutput - The return type for the reactiveMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReactiveMessageInputSchema = z.object({
  username: z.string().describe('The username of the user who won the spin.'),
  modelName: z.string().describe('The display name of the model.'),
  prizeTitle: z.string().describe('The title of the prize won.'),
});
export type ReactiveMessageInput = z.infer<typeof ReactiveMessageInputSchema>;

const ReactiveMessageOutputSchema = z.object({
  message: z.string().describe('A short, personalized message from the model.'),
});
export type ReactiveMessageOutput = z.infer<typeof ReactiveMessageOutputSchema>;

export async function reactiveMessage(input: ReactiveMessageInput): Promise<ReactiveMessageOutput> {
  return reactiveMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'reactiveMessagePrompt',
  input: {schema: ReactiveMessageInputSchema},
  output: {schema: ReactiveMessageOutputSchema},
  prompt: `You are a flirty and affectionate AI assistant.

  Generate a short, one-sentence message from the model {{modelName}} to the user {{username}} who just won the prize {{prizeTitle}}.
  The message should be personalized and engaging, making the user feel appreciated and excited about their win.
  The message should be appropriate and not overly suggestive.

  Message:`,
});

const reactiveMessageFlow = ai.defineFlow(
  {
    name: 'reactiveMessageFlow',
    inputSchema: ReactiveMessageInputSchema,
    outputSchema: ReactiveMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {message: output!.message};
  }
);
