'use server';
/**
 * @fileOverview A Genkit flow for suggesting creative invitation text based on event details and tone.
 *
 * - suggestInvitationText - A function that handles the invitation text suggestion process.
 * - InvitationTextSuggesterInput - The input type for the suggestInvitationText function.
 * - InvitationTextSuggesterOutput - The return type for the suggestInvitationText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const InvitationTextSuggesterInputSchema = z.object({
  eventName: z.string().describe('The name of the event.'),
  date: z.string().describe('The date of the event (e.g., "July 15, 2024").'),
  time: z.string().describe('The time of the event (e.g., "6:00 PM").'),
  location: z.string().describe('The location of the event.'),
  description: z.string().describe('A brief description of what the event is about.'),
  tone: z
    .string()
    .describe(
      'The desired tone for the invitation (e.g., "formal", "casual", "whimsical", "professional").'
    ),
  keyInfo: z
    .array(z.string())
    .optional()
    .describe('Any specific keywords or key information that must be included in the invitation.'),
});
export type InvitationTextSuggesterInput = z.infer<
  typeof InvitationTextSuggesterInputSchema
>;

// Output Schema
const InvitationTextSuggesterOutputSchema = z.object({
  suggestedText: z.string().describe('The AI-suggested creative invitation wording.'),
});
export type InvitationTextSuggesterOutput = z.infer<
  typeof InvitationTextSuggesterOutputSchema
>;

// Wrapper function
export async function suggestInvitationText(
  input: InvitationTextSuggesterInput
): Promise<InvitationTextSuggesterOutput> {
  return suggestInvitationTextFlow(input);
}

// Prompt definition
const suggestInvitationTextPrompt = ai.definePrompt({
  name: 'suggestInvitationTextPrompt',
  input: {schema: InvitationTextSuggesterInputSchema},
  output: {schema: InvitationTextSuggesterOutputSchema},
  prompt: `You are an expert copywriter specializing in creating engaging and polished invitation wording for various events.

Your task is to generate creative and refined invitation text based on the provided event details and desired tone. Focus on making the invitation appealing and informative.

---
Event Details:
Event Name: {{{eventName}}}
Date: {{{date}}}
Time: {{{time}}}
Location: {{{location}}}
Description: {{{description}}}
Desired Tone: {{{tone}}}

{{#if keyInfo}}
Key Information to Include:
{{#each keyInfo}}- {{{this}}}
{{/each}}
{{/if}}
---

Please generate the invitation text, ensuring it adheres to the desired tone and includes all essential details. Structure it as a single, coherent piece of text. The output MUST be a JSON object matching the InvitationTextSuggesterOutputSchema.`,
});

// Flow definition
const suggestInvitationTextFlow = ai.defineFlow(
  {
    name: 'suggestInvitationTextFlow',
    inputSchema: InvitationTextSuggesterInputSchema,
    outputSchema: InvitationTextSuggesterOutputSchema,
  },
  async input => {
    const {output} = await suggestInvitationTextPrompt(input);
    return output!;
  }
);
