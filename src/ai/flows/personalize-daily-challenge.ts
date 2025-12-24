'use server';

/**
 * @fileOverview A flow to personalize the daily challenge node based on user performance and learning goals.
 *
 * This flow uses GenAI to select a challenge that is both relevant and slightly above the user's current skill level,
 * maximizing engagement and learning effectiveness.
 *
 * - personalizeDailyChallenge - A function that personalizes the daily challenge.
 * - PersonalizeDailyChallengeInput - The input type for the personalizeDailyChallenge function.
 * - PersonalizeDailyChallengeOutput - The return type for the personalizeDailyChallenge function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizeDailyChallengeInputSchema = z.object({
  userProfile: z
    .object({
      learningGoals: z.string().describe('The user learning goals'),
      pastPerformance: z.string().describe('The user past performance data'),
      currentSkillLevel: z.string().describe('The user current skill level'),
    })
    .describe('The user profile data.'),
});
export type PersonalizeDailyChallengeInput = z.infer<typeof PersonalizeDailyChallengeInputSchema>;

const PersonalizeDailyChallengeOutputSchema = z.object({
  challengeTitle: z.string().describe('The title of the personalized daily challenge.'),
  challengeDescription: z.string().describe('A brief description of the challenge.'),
  challengeDifficulty: z.enum(['easy', 'medium', 'hard']).describe('The difficulty level of the challenge.'),
  xpReward: z.number().describe('The amount of XP rewarded for completing the challenge.'),
});
export type PersonalizeDailyChallengeOutput = z.infer<typeof PersonalizeDailyChallengeOutputSchema>;

export async function personalizeDailyChallenge(input: PersonalizeDailyChallengeInput): Promise<PersonalizeDailyChallengeOutput> {
  return personalizeDailyChallengeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizeDailyChallengePrompt',
  input: {schema: PersonalizeDailyChallengeInputSchema},
  output: {schema: PersonalizeDailyChallengeOutputSchema},
  prompt: `You are an AI-powered challenge personalization system for a Python compiler learning platform.
  Given the user's profile, including their learning goals, past performance, and current skill level, select a daily challenge that is both relevant and slightly above their current skill level.

  User Profile:
  Learning Goals: {{{userProfile.learningGoals}}}
  Past Performance: {{{userProfile.pastPerformance}}}
  Current Skill Level: {{{userProfile.currentSkillLevel}}}

  Based on this information, generate a personalized daily challenge with a title, description, difficulty (easy, medium, or hard), and XP reward.
  Ensure the challenge is engaging and maximizes the user's learning effectiveness.

  Output the challenge details in JSON format.
  Follow the schema descriptions closely for output formatting.
  `, // Ensure this prompt aligns with the requested functionality
});

const personalizeDailyChallengeFlow = ai.defineFlow(
  {
    name: 'personalizeDailyChallengeFlow',
    inputSchema: PersonalizeDailyChallengeInputSchema,
    outputSchema: PersonalizeDailyChallengeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
