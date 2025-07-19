'use server';

/**
 * @fileOverview AI-powered pronunciation feedback for Yoruba, Hausa, and Igbo.
 *
 * - getPronunciationFeedback - Provides feedback on pronunciation of words and phrases.
 * - PronunciationFeedbackInput - The input type for the getPronunciationFeedback function.
 * - PronunciationFeedbackOutput - The return type for the getPronunciationFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const PronunciationFeedbackInputSchema = z.object({
  language: z.enum(['yoruba', 'hausa', 'igbo']).describe('The language to practice.'),
  phrase: z.string().describe('The word or phrase to pronounce.'),
  audioDataUri: z
    .string()
    .describe(
      'The recorded audio of the user pronouncing the phrase, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'  
    ),
});
export type PronunciationFeedbackInput = z.infer<typeof PronunciationFeedbackInputSchema>;

const PronunciationFeedbackOutputSchema = z.object({
  feedback: z.string().describe('AI feedback on the user\'s pronunciation.'),
  score: z.number().describe('A score (0-1) indicating the accuracy of the pronunciation.'),
});
export type PronunciationFeedbackOutput = z.infer<typeof PronunciationFeedbackOutputSchema>;

export async function getPronunciationFeedback(input: PronunciationFeedbackInput): Promise<PronunciationFeedbackOutput> {
  return pronunciationFeedbackFlow(input);
}

const pronunciationFeedbackPrompt = ai.definePrompt({
  name: 'pronunciationFeedbackPrompt',
  input: {schema: PronunciationFeedbackInputSchema},
  output: {schema: PronunciationFeedbackOutputSchema},
  prompt: `You are an AI language tutor specializing in providing feedback on pronunciation.

You will receive the user's recording of a phrase in {{{language}}}, along with the correct phrase.  You should provide feedback to the user, and a score between 0 and 1 representing the accuracy of the pronunciation.

Language: {{{language}}}
Phrase to pronounce: {{{phrase}}}
User Recording: {{media url=audioDataUri}}`,
});

const pronunciationFeedbackFlow = ai.defineFlow(
  {
    name: 'pronunciationFeedbackFlow',
    inputSchema: PronunciationFeedbackInputSchema,
    outputSchema: PronunciationFeedbackOutputSchema,
  },
  async input => {
    const {output} = await pronunciationFeedbackPrompt(input);
    return output!;
  }
);
