'use server';
/**
 * @fileOverview A Genkit flow for summarizing document and note content.
 *
 * - summarizeDocumentContent - A function that summarizes the provided text content.
 * - SummarizeDocumentContentInput - The input type for the summarizeDocumentContent function.
 * - SummarizeDocumentContentOutput - The return type for the summarizeDocumentContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeDocumentContentInputSchema = z.object({
  documentContent: z.string().describe('The document or note content to be summarized.'),
});
export type SummarizeDocumentContentInput = z.infer<typeof SummarizeDocumentContentInputSchema>;

const SummarizeDocumentContentOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the provided document content.'),
});
export type SummarizeDocumentContentOutput = z.infer<typeof SummarizeDocumentContentOutputSchema>;

export async function summarizeDocumentContent(
  input: SummarizeDocumentContentInput
): Promise<SummarizeDocumentContentOutput> {
  return summarizeDocumentContentFlow(input);
}

const summarizePrompt = ai.definePrompt({
  name: 'summarizeDocumentPrompt',
  input: {schema: SummarizeDocumentContentInputSchema},
  output: {schema: SummarizeDocumentContentOutputSchema},
  prompt: `Please summarize the following document content, focusing on the main ideas and key points. Provide a concise summary that captures the essence of the text.

Document Content: {{{documentContent}}}`,
});

const summarizeDocumentContentFlow = ai.defineFlow(
  {
    name: 'summarizeDocumentContentFlow',
    inputSchema: SummarizeDocumentContentInputSchema,
    outputSchema: SummarizeDocumentContentOutputSchema,
  },
  async input => {
    const {output} = await summarizePrompt(input);
    return output!;
  }
);
