'use server';

/**
 * @fileOverview A meme generation AI agent.
 *
 * - memeGenerator - A function that handles the meme generation process.
 * - MemeGeneratorInput - The input type for the memeGenerator function.
 * - MemeGeneratorOutput - The return type for the memeGenerator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MemeGeneratorInputSchema = z.object({
  topText: z.string().describe('The text to place at the top of the meme.'),
  bottomText: z
    .string()
    .describe('The text to place at the bottom of the meme.'),
  imageUrl: z.string().url().describe('The URL of the base image for the meme.'),
});
export type MemeGeneratorInput = z.infer<typeof MemeGeneratorInputSchema>;

const MemeGeneratorOutputSchema = z.object({
  memeDataUri: z.string().describe('The generated meme image as a data URI.'),
});
export type MemeGeneratorOutput = z.infer<typeof MemeGeneratorOutputSchema>;

export async function memeGenerator(
  input: MemeGeneratorInput
): Promise<MemeGeneratorOutput> {
  return memeGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'memeGeneratorPrompt',
  input: {schema: MemeGeneratorInputSchema},
  output: {schema: MemeGeneratorOutputSchema},
  prompt: `You are a meme generator. You will be given an image and two pieces of text.
Place the first piece of text (topText) at the top of the image and the second piece of text (bottomText) at the bottom.
Use a classic meme font (like Impact, white with a black border).
Make the text large and easy to read.
Return the final image as a data URI.

Image: {{media url=imageUrl}}
Top Text: {{{topText}}}
Bottom Text: {{{bottomText}}}
`,
});

const memeGeneratorFlow = ai.defineFlow(
  {
    name: 'memeGeneratorFlow',
    inputSchema: MemeGeneratorInputSchema,
    outputSchema: MemeGeneratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
