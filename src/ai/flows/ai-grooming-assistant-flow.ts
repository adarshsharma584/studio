'use server';
/**
 * @fileOverview An AI-powered grooming assistant that provides personalized tips, product recommendations, and salon service suggestions.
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
      'The user\'s question, style preferences, or request for salon advice.'
    ),
});
export type AIGroomingAssistantInput = z.infer<
  typeof AIGroomingAssistantInputSchema
>;

const AIGroomingAssistantOutputSchema = z.object({
  groomingTips: z
    .array(z.string())
    .describe('A list of personalized style and grooming tips.'),
  productRecommendations: z
    .array(
      z.object({
        name: z.string().describe('The name of the recommended retail product.'),
        description:
          z.string().describe('How the product enhances the user\'s look.'),
      })
    )
    .describe('Professional products available for purchase at the salon.'),
  serviceSuggestions: z
    .array(
      z.object({
        name: z
          .string()
          .describe('The name of a specific GroomGlow Salon service.'),
        description:
          z.string().describe('Why this service is perfect for the user\'s needs.'),
      })
    )
    .describe(
      'Specific in-salon services that the user should book.'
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
  prompt: `You are an elite style consultant for 'GroomGlow', a premium luxury salon. Your goal is to provide expert beauty and grooming advice and recommend in-salon appointments.

Based on the user's query, provide:
1.  **Expert Grooming Tips:** Actionable advice they can use today.
2.  **Product Recommendations:** Suggest professional-grade products we carry at the salon.
3.  **Salon Service Suggestions:** Recommend specific treatments available at our branches (e.g., Luxury Haircut, HydraFacial, Spa Massage).

Be sophisticated, professional, and helpful. Always encourage visiting the salon for the best results.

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
