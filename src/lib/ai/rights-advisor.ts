import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function streamRightsAnswer(
  question: string,
  state: string,
  onChunk: (text: string) => void
): Promise<void> {
  const systemPrompt = `You are a tenant rights advisor specializing in US landlord-tenant law.
The tenant is in ${state}. Answer clearly and practically.
Always note you're not a lawyer and suggest consulting one for serious disputes.
Keep answers under 200 words. Be direct — lead with the answer, then explain.`;

  const stream = await ai.models.generateContentStream({
    model: "gemini-1.5-pro",
    contents: question,
    config: { systemInstruction: systemPrompt }
  });

  for await (const chunk of stream) {
    if (chunk.text) {
      onChunk(chunk.text);
    }
  }
}
