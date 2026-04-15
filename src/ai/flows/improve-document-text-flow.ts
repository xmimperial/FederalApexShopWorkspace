
'use server';
/**
 * @fileOverview An AI assistant flow for suggesting improvements to written text.
 *
 * - improveDocumentText - A function that suggests improvements for written text.
 * - ImproveDocumentTextInput - The input type for the improveDocumentText function.
 * - ImproveDocumentTextOutput - The return type for the improveDocumentText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveDocumentTextInputSchema = z.object({
  text: z.string().describe('The text content to be improved.'),
});
export type ImproveDocumentTextInput = z.infer<typeof ImproveDocumentTextInputSchema>;

const ImproveDocumentTextOutputSchema = z.object({
  improvedText: z
    .string()
    .describe('The suggested improved version of the text.'),
});
export type ImproveDocumentTextOutput = z.infer<typeof ImproveDocumentTextOutputSchema>;

export async function improveDocumentText(
  input: ImproveDocumentTextInput
): Promise<ImproveDocumentTextOutput> {
  return improveDocumentTextFlow(input);
}

const improveDocumentTextPrompt = ai.definePrompt({
  name: 'improveDocumentTextPrompt',
  input: {schema: ImproveDocumentTextInputSchema},
  output: {schema: ImproveDocumentTextOutputSchema},
  prompt: `You are an AI assistant tasked with improving written text.
Your goal is to enhance the clarity, grammar, and style of the provided text.
Analyze the text carefully and suggest a revised version that is more concise, grammatically correct, and stylistically appropriate.

Here is the original text:

\`\`\`
{{{text}}}
\`\`\`

Please provide only the improved text in your response.`,
});

const improveDocumentTextFlow = ai.defineFlow(
  {
    name: 'improveDocumentTextFlow',
    inputSchema: ImproveDocumentTextInputSchema,
    outputSchema: ImproveDocumentTextOutputSchema,
  },
  async input => {
    const {output} = await improveDocumentTextPrompt(input);
    return output!;
  }
);
