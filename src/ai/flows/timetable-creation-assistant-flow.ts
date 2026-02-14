'use server';
/**
 * @fileOverview A Genkit flow for the Timetable Creation Assistant.
 *
 * - timetableCreationAssistant - A function that parses natural language descriptions
 *   of classes and returns structured timetable entries.
 * - TimetableCreationAssistantInput - The input type for the timetableCreationAssistant function.
 * - TimetableCreationAssistantOutput - The return type for the timetableCreationAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TimetableCreationAssistantInputSchema = z.object({
  naturalLanguageDescription: z.string().describe('A natural language description of timetable changes, e.g., "Add Data Structures on Mon and Wed from 9 AM to 10 AM, taught by Dr. Smith" or "Update my Monday Artificial Intelligence class to start at 10:00 AM".')
});
export type TimetableCreationAssistantInput = z.infer<typeof TimetableCreationAssistantInputSchema>;

const DayOfWeekSchema = z.enum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']);
const TimeFormatRegex = /^([01]\d|2[0-3]):([0-5]\d)$/; // HH:MM (24-hour) format

const TimetableCreationAssistantOutputSchema = z.array(
  z.object({
    action: z.enum(['add', 'update']).describe('The action to perform: "add" for new entries, "update" for modifying existing entries. Use "add" if the user describes a new class. Use "update" if they describe changes to an existing class (e.g., change time, room).'),
    subjectName: z.string().describe('The name of the subject.'),
    facultyName: z.string().optional().nullable().describe('The name of the faculty teaching the subject. Null if not specified.'),
    day: DayOfWeekSchema.describe('The day of the week the class is held. E.g., "Monday".'),
    startTime: z.string().regex(TimeFormatRegex, 'Time must be in HH:MM (24-hour) format.').describe('The start time of the class in HH:MM (24-hour) format. E.g., "09:00", "13:30".'),
    endTime: z.string().regex(TimeFormatRegex, 'Time must be in HH:MM (24-hour) format.').optional().nullable().describe('The end time of the class in HH:MM (24-hour) format. Null if not specified or not changed during an update.'),
    room: z.string().optional().nullable().describe('The room number or location of the class. Null if not specified.'),
    originalDescription: z.string().describe('The specific part of the natural language description that this timetable entry was derived from.')
  })
).describe('A list of structured timetable changes extracted from the natural language description.');
export type TimetableCreationAssistantOutput = z.infer<typeof TimetableCreationAssistantOutputSchema>;

export async function timetableCreationAssistant(input: TimetableCreationAssistantInput): Promise<TimetableCreationAssistantOutput> {
  return timetableCreationAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'timetableCreationPrompt',
  input: {schema: TimetableCreationAssistantInputSchema},
  output: {schema: TimetableCreationAssistantOutputSchema},
  prompt: `You are an AI assistant for managing a college timetable. Your task is to parse a student's natural language description of their classes and convert it into a structured JSON array representing timetable entries.\n\nStrictly adhere to the provided JSON schema for the output.\n\nHere are the rules for parsing and formatting:\n1.  **Multiple Entries**: If the student describes a class that occurs on multiple days (e.g., "Mon and Wed"), you must create a separate JSON object in the array for each day.\n2.  **Action Field**:\n    *   Set \
"action": "add"\
 if the description clearly implies adding a new class.\n    *   Set \
"action": "update"\
 if the description implies modifying an existing class (e.g., "update my AI class", "change the time for my Physics class").\n3.  **Subject Name**: Extract the full subject name.\n4.  **Faculty Name**: Extract the faculty's name if provided. If not, set to \
null\
.\n5.  **Day**: Convert any day abbreviation (e.g., "Mon", "Tues", "Wed", "Thurs", "Fri", "Sat", "Sun") or variations (e.g., "Mondays") to their full name (e.g., "Monday", "Tuesday", etc.).\n6.  **Start and End Time**:\n    *   Convert all time formats (e.g., "9 AM", "1:30 PM", "09:00", "13:30") to HH:MM (24-hour) format (e.g., "09:00", "13:30").\n    *   If only a start time is given for an 'add' action, infer a reasonable end time if possible (e.g., 1 hour later), otherwise if end time is not mentioned, set to \
null\
 in the output. For 'update' action, if only start time is changed, set \
endTime\
 to \
null\
 to indicate it's not being updated.\n7.  **Room**: Extract the room number or location if provided. If not, set to \
null\
.\n8.  **Original Description**: Capture the exact segment of the input natural language description that corresponds to the specific timetable entry.\n\nExample 1 (Adding multiple classes/days):\nInput: "Add Data Structures on Mon and Wed from 9 AM to 10 AM, taught by Dr. Smith. Also, I have Database Management System on Tuesdays from 11:30 to 12:30 in Room 205."\nOutput:\n[\n  {\n    "action": "add",\n    "subjectName": "Data Structures",\n    "facultyName": "Dr. Smith",\n    "day": "Monday",\n    "startTime": "09:00",\n    "endTime": "10:00",\n    "room": null,\n    "originalDescription": "Data Structures on Mon from 9 AM to 10 AM, taught by Dr. Smith"\n  },\n  {\n    "action": "add",\n    "subjectName": "Data Structures",\n    "facultyName": "Dr. Smith",\n    "day": "Wednesday",\n    "startTime": "09:00",\n    "endTime": "10:00",\n    "room": null,\n    "originalDescription": "Data Structures on Wed from 9 AM to 10 AM, taught by Dr. Smith"\n  },\n  {\n    "action": "add",\n    "subjectName": "Database Management System",\n    "facultyName": null,\n    "day": "Tuesday",\n    "startTime": "11:30",\n    "endTime": "12:30",\n    "room": "Room 205",\n    "originalDescription": "Database Management System on Tuesdays from 11:30 to 12:30 in Room 205"\n  }\n]\n\nExample 2 (Adding a single class):\nInput: "I have Web Development from 1 PM to 2:30 PM every Friday with Prof. Anya."\nOutput:\n[\n  {\n    "action": "add",\n    "subjectName": "Web Development",\n    "facultyName": "Prof. Anya",\n    "day": "Friday",\n    "startTime": "13:00",\n    "endTime": "14:30",\n    "room": null,\n    "originalDescription": "Web Development from 1 PM to 2:30 PM every Friday with Prof. Anya."
  }\n]\n\nExample 3 (Updating a class):\nInput: "Update my Monday Artificial Intelligence class to start at 10:00 AM instead of 9:00 AM and move it to Room 301."\nOutput:\n[\n  {\n    "action": "update",\n    "subjectName": "Artificial Intelligence",\n    "facultyName": null,\n    "day": "Monday",\n    "startTime": "10:00",\n    "endTime": null,\n    "room": "Room 301",\n    "originalDescription": "Monday Artificial Intelligence class to start at 10:00 AM instead of 9:00 AM and move it to Room 301."
  }\n]\n\nYour response should only contain the JSON array.\n\nNatural language description: {{{naturalLanguageDescription}}}`
});

const timetableCreationAssistantFlow = ai.defineFlow(
  {
    name: 'timetableCreationAssistantFlow',
    inputSchema: TimetableCreationAssistantInputSchema,
    outputSchema: TimetableCreationAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
