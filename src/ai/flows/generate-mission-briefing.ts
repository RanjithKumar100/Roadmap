'use server';

/**
 * @fileOverview A Genkit flow to generate a tooltip explaining why a mission is locked and suggesting actions to unlock it.
 *
 * - generateMissionBriefing - A function that generates the mission briefing text.
 * - GenerateMissionBriefingInput - The input type for the generateMissionBriefing function.
 * - GenerateMissionBriefingOutput - The return type for the generateMissionBriefing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMissionBriefingInputSchema = z.object({
  missionName: z.string().describe('The name of the mission.'),
  reasonLocked: z.string().describe('The reason why the mission is locked.'),
  suggestedAction: z.string().describe('A suggested action to unlock the mission.'),
});
export type GenerateMissionBriefingInput = z.infer<typeof GenerateMissionBriefingInputSchema>;

const GenerateMissionBriefingOutputSchema = z.object({
  briefingText: z.string().describe('A short text explaining why the mission is locked and what to do.'),
});
export type GenerateMissionBriefingOutput = z.infer<typeof GenerateMissionBriefingOutputSchema>;

export async function generateMissionBriefing(input: GenerateMissionBriefingInput): Promise<GenerateMissionBriefingOutput> {
  return generateMissionBriefingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMissionBriefingPrompt',
  input: {schema: GenerateMissionBriefingInputSchema},
  output: {schema: GenerateMissionBriefingOutputSchema},
  prompt: `You are an AI assistant in a Cyberpunk 2077 x Detroit: Become Human themed game. A user has clicked on a locked mission node. Explain to the user in a brief, helpful and in-universe manner why the mission is locked and what they can do to unlock it. 

Mission Name: {{{missionName}}}
Reason Locked: {{{reasonLocked}}}
Suggested Action: {{{suggestedAction}}}

Response:
`,
});

const generateMissionBriefingFlow = ai.defineFlow(
  {
    name: 'generateMissionBriefingFlow',
    inputSchema: GenerateMissionBriefingInputSchema,
    outputSchema: GenerateMissionBriefingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
