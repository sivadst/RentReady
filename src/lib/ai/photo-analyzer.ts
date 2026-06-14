import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeRoomPhoto(imageBase64: string, roomName: string): Promise<string> {
  const prompt = `This is a move-in photo of a rental unit's ${roomName}.
Describe the condition objectively in 2-3 sentences as if writing an inspection report.
Note any visible damage, wear, stains, or issues. If the condition appears good, say so.
Be specific and factual — this may be used as legal evidence.`;

  const response = await ai.models.generateContent({
    model: "gemini-1.5-pro",
    contents: [
      { text: prompt },
      {
        inlineData: {
          mimeType: "image/jpeg",
          data: imageBase64,
        }
      }
    ]
  });

  return response.text?.trim() || "Unable to analyze photo.";
}
