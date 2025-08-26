'use server';

/**
 * @fileOverview An anime recommendation AI agent.
 *
 * - animeRecommendation - A function that handles the anime recommendation process.
 * - AnimeRecommendationInput - The input type for the animeRecommendation function.
 * - AnimeRecommendationOutput - The return type for the animeRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnimeRecommendationInputSchema = z.object({
  viewingHistory: z
    .string()
    .describe(
      'A description of the user viewing history and preferences.'
    ),
});
export type AnimeRecommendationInput = z.infer<typeof AnimeRecommendationInputSchema>;

const AnimeRecommendationOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      title: z.string().describe('The title of the recommended anime.'),
      genre: z.string().describe('The genre of the recommended anime.'),
      description: z.string().describe('A brief description of the anime.'),
      reason: z.string().describe('The reason why this anime is recommended based on the viewing history.'),
    })
  ).describe('A list of recommended anime based on the user viewing history.'),
});
export type AnimeRecommendationOutput = z.infer<typeof AnimeRecommendationOutputSchema>;

export async function animeRecommendation(input: AnimeRecommendationInput): Promise<AnimeRecommendationOutput> {
  return animeRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'animeRecommendationPrompt',
  input: {schema: AnimeRecommendationInputSchema},
  output: {schema: AnimeRecommendationOutputSchema},
  prompt: `You are an expert anime recommendation engine.

You will receive the user's viewing history and preferences, and you will recommend anime series that the user might enjoy.

User Viewing History and Preferences: {{{viewingHistory}}}

Please provide a list of anime recommendations based on the user's viewing history. Include the title, genre, description, and reason for each recommendation.
`,
});

const animeRecommendationFlow = ai.defineFlow(
  {
    name: 'animeRecommendationFlow',
    inputSchema: AnimeRecommendationInputSchema,
    outputSchema: AnimeRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
