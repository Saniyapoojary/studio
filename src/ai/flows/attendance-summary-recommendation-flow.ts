'use server';
/**
 * @fileOverview An AI agent that provides a summary of a student's attendance and proactive recommendations.
 *
 * - attendanceSummaryRecommendation - A function that handles the attendance summary and recommendation process.
 * - AttendanceSummaryRecommendationInput - The input type for the attendanceSummaryRecommendation function.
 * - AttendanceSummaryRecommendationOutput - The return type for the attendanceSummaryRecommendation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AttendanceSummaryRecommendationInputSchema = z.object({
  subjectsAttendance: z.array(
    z.object({
      subjectName: z.string().describe('The name of the subject.'),
      attendedClasses: z.number().int().min(0).describe('Number of classes attended in this subject.'),
      totalClasses: z.number().int().min(0).describe('Total number of classes held for this subject.'),
    })
  ).describe('An array of attendance data for various subjects for a student.'),
});
export type AttendanceSummaryRecommendationInput = z.infer<typeof AttendanceSummaryRecommendationInputSchema>;

const AttendanceSummaryRecommendationOutputSchema = z.object({
  overallSummary: z.string().describe('An overall summary of the student\'s attendance across all subjects, highlighting critical areas.'),
  subjectRecommendations: z.array(
    z.object({
      subjectName: z.string().describe('The name of the subject.'),
      currentPercentage: z.number().describe('The current attendance percentage for the subject.'),
      recommendation: z.string().describe('A recommendation for the student, e.g., "You can miss 2 more classes safely." or "You must attend 5 more classes to reach 85%."'),
    })
  ).describe('A list of detailed recommendations for each subject based on the 85% attendance requirement.'),
});
export type AttendanceSummaryRecommendationOutput = z.infer<typeof AttendanceSummaryRecommendationOutputSchema>;

export async function attendanceSummaryRecommendation(input: AttendanceSummaryRecommendationInput): Promise<AttendanceSummaryRecommendationOutput> {
  return attendanceSummaryRecommendationFlow(input);
}

const attendanceSummaryRecommendationPrompt = ai.definePrompt({
  name: 'attendanceSummaryRecommendationPrompt',
  input: { schema: AttendanceSummaryRecommendationInputSchema },
  output: { schema: AttendanceSummaryRecommendationOutputSchema },
  prompt: `You are an intelligent attendance advisor for a college student. Your goal is to provide a comprehensive summary of the student's attendance across all subjects and offer proactive recommendations.

The student needs to maintain at least 85% attendance in each subject.

Here is the attendance data for the student:

{{#each subjectsAttendance}}
Subject: {{{subjectName}}}
Attended: {{{attendedClasses}}}
Total: {{{totalClasses}}}
---
{{/each}}

Please provide:
1. An overall summary of the student's attendance across all subjects, highlighting critical areas.
2. For each subject:
   - Calculate the current percentage.
   - If the percentage is below 85%, calculate how many consecutive future classes they must attend to reach exactly 85%.
   - If the percentage is above 85%, calculate how many future classes they can miss before they fall below 85%.
   - Provide a specific recommendation for the student based on these calculations.`,
});

const attendanceSummaryRecommendationFlow = ai.defineFlow(
  {
    name: 'attendanceSummaryRecommendationFlow',
    inputSchema: AttendanceSummaryRecommendationInputSchema,
    outputSchema: AttendanceSummaryRecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await attendanceSummaryRecommendationPrompt(input);
    return output!;
  }
);
