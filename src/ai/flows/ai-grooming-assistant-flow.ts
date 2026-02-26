'use server';
/**
 * @fileOverview An AI-powered grooming assistant that provides personalized tips, product recommendations, and service suggestions.
 *
 * - aiGroomingAssistant - A function that handles the AI grooming assistant process.
 * - AIGroomingAssistantInput - The input type for the aiGroomingAssistant function.
 * - AIGroomingAssistantOutput - The return type for the aiGroomingAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIGroomingAssistantInputSchema = z.object({
  userQuery: z
    .string()
    .describe(
      'The user\'s question, preferences, or request for grooming advice.'
    ),
});
export type AIGroomingAssistantInput = z.infer<
  typeof AIGroomingAssistantInputSchema
>;

const AIGroomingAssistantOutputSchema = z.object({
  groomingTips: z
    .array(z.string())
    .describe('A list of personalized grooming tips.'),
  productRecommendations: z
    .array(
      z.object({
        name: z.string().describe('The name of the recommended product.'),
        description:
          z.string().describe('A brief description of the product and its benefits.'),
      })
    )
    .describe('A list of product recommendations relevant to the user\'s query.'),
  serviceSuggestions: z
    .array(
      z.object({
        name: z
          .string()
          .describe('The name of a suggested GroomGlow service.'),
        description:
          z.string().describe('A brief description of the service and its benefits.'),
      })
    )
    .describe(
      'A list of GroomGlow service suggestions that might interest the user.'
    ),
});
export type AIGroomingAssistantOutput = z.infer<
  typeof AIGroomingAssistantOutputSchema
>;

export async function aiGroomingAssistant(
  input: AIGroomingAssistantInput
): Promise<AIGroomingAssistantOutput> {
  return aiGroomingAssistantFlow(input);
}

const groomingAssistantPrompt = ai.definePrompt({
  name: 'groomingAssistantPrompt',
  input: {schema: AIGroomingAssistantInputSchema},
  output: {schema: AIGroomingAssistantOutputSchema},
  prompt: `You are an expert grooming and beauty assistant for 'GroomGlow', a premium at-home grooming & beauty services booking app. Your goal is to provide personalized and helpful advice to users.

Based on the user's query, provide:
1.  **Personalized Grooming Tips:** Offer actionable advice.
2.  **Product Recommendations:** Suggest relevant grooming or beauty products. Include product name and a brief description.
3.  **Service Suggestions:** Recommend specific services available through the GroomGlow app. Include service name and a brief description.

Be creative, informative, and encouraging. Focus on solutions and insights that enhance the user's beauty and grooming routine. Ensure all responses are formatted as a JSON object matching the output schema provided.

User Query: {{{userQuery}}}`,
});

const aiGroomingAssistantFlow = ai.defineFlow(
  {
    name: 'aiGroomingAssistantFlow',
    inputSchema: AIGroomingAssistantInputSchema,
    outputSchema: AIGroomingAssistantOutputSchema,
  },
  async input => {
    const {output} = await groomingAssistantPrompt(input);
    return output!;
  }
);
