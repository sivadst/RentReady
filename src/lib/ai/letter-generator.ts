import { GoogleGenAI } from "@google/genai";
import { getStateRights } from "../tenant-rights/by-state";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export type LetterType =
  | "deposit_dispute"
  | "repair_request"
  | "habitability"
  | "harassment"
  | "lease_termination";

interface GenerateLetterOptions {
  type: LetterType;
  tenant: { name: string; email: string };
  property: {
    address: string;
    city: string;
    state: string;
    moveInDate: string;
    depositAmount?: number;
    landlordName?: string;
    landlordEmail?: string;
  };
  issues: Array<{ title: string; description: string; createdAt: string }>;
  customContext?: string;
}

export async function generateDisputeLetter(opts: GenerateLetterOptions): Promise<string> {
  const stateRights = getStateRights(opts.property.state);

  const systemPrompt = `You are a tenant rights advocate helping renters write professional, firm dispute letters to landlords.
Write formal letters in US legal business format. Be assertive but professional. Cite specific state laws where relevant.
Reference specific documented evidence (issues, dates) provided. Never fabricate laws or case numbers.
Output ONLY the letter text — no preamble, no commentary.`;

  const userPrompt = `Write a ${opts.type.replace(/_/g, " ")} letter for:

TENANT: ${opts.tenant.name} (${opts.tenant.email})
PROPERTY: ${opts.property.address}, ${opts.property.city}, ${opts.property.state}
MOVE-IN DATE: ${opts.property.moveInDate}
${opts.property.depositAmount ? `DEPOSIT PAID: $${opts.property.depositAmount}` : ""}
LANDLORD: ${opts.property.landlordName ?? "Property Manager"} ${opts.property.landlordEmail ? `(${opts.property.landlordEmail})` : ""}

DOCUMENTED ISSUES:
${opts.issues.map((i, n) => `${n + 1}. ${i.title} (logged ${i.createdAt}): ${i.description}`).join("\n")}

${opts.customContext ? `ADDITIONAL CONTEXT FROM TENANT:\n${opts.customContext}` : ""}

STATE TENANT RIGHTS (${opts.property.state}):
${stateRights}

Write the complete letter:`;

  const response = await ai.models.generateContent({
    model: "gemini-1.5-pro",
    contents: userPrompt,
    config: { systemInstruction: systemPrompt }
  });

  return response.text?.trim() || "";
}
