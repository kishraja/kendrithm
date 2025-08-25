'use server';

/**
 * @fileOverview Generates a personalized opening introduction based on user persona.
 *
 * - generatePersonalizedIntroduction - A function that generates a personalized introduction.
 * - PersonalizedIntroductionInput - The input type for the generatePersonalizedIntroduction function.
 * - PersonalizedIntroductionOutput - The return type for the generatePersonalizedIntroduction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedIntroductionInputSchema = z.object({
  userPersona: z
    .string()
    .describe('The persona of the user visiting the website.'),
  pageContext: z
    .string()
    .describe('The context of the page the introduction will be displayed on.'),
  otherContentLength: z
    .number()
    .describe('The length of the other content on the page, in words.'),
});
export type PersonalizedIntroductionInput = z.infer<
  typeof PersonalizedIntroductionInputSchema
>;

const PersonalizedIntroductionOutputSchema = z.object({
  introduction: z
    .string()
    .describe('The personalized introduction for the user.'),
  reasoning: z
    .string()
    .describe('The reasoning for the introduction and its length.'),
});
export type PersonalizedIntroductionOutput = z.infer<
  typeof PersonalizedIntroductionOutputSchema
>;

export async function generatePersonalizedIntroduction(
  input: PersonalizedIntroductionInput
): Promise<PersonalizedIntroductionOutput> {
  return personalizedIntroductionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedIntroductionPrompt',
  input: {schema: PersonalizedIntroductionInputSchema},
  output: {schema: PersonalizedIntroductionOutputSchema},
  prompt: `You are an expert copywriter specializing in creating personalized introductions for websites.

You will generate a personalized opening introduction based on the user persona provided and the context of the page it will be displayed on. You will also reason about the optimal length of the introduction given the other content on the page.

User Persona: {{{userPersona}}}
Page Context: {{{pageContext}}}
Other Content Length: {{{otherContentLength}}} words

Instructions:
1.  Write an engaging and relevant introduction tailored to the user persona and page context.
2.  Reason about the optimal length of the introduction, considering the other content on the page. Shorter is better. Do not exceed 75 words.
3.  Return both the introduction and the reasoning in the specified JSON format.

Output:
`, safetySettings: [
    {
      category: 'HARM_CATEGORY_HATE_SPEECH',
      threshold: 'BLOCK_ONLY_HIGH',
    },
    {
      category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
      threshold: 'BLOCK_NONE',
    },
    {
      category: 'HARM_CATEGORY_HARASSMENT',
      threshold: 'BLOCK_MEDIUM_AND_ABOVE',
    },
    {
      category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
      threshold: 'BLOCK_LOW_AND_ABOVE',
    },
  ],
});

const personalizedIntroductionFlow = ai.defineFlow(
  {
    name: 'personalizedIntroductionFlow',
    inputSchema: PersonalizedIntroductionInputSchema,
    outputSchema: PersonalizedIntroductionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
