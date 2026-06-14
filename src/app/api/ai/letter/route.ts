import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generateDisputeLetter } from "@/lib/ai/letter-generator";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (user?.plan !== "pro") {
    return Response.json({ error: "upgrade_required", message: "Pro plan required to generate AI letters." }, { status: 403 });
  }

  const body = await req.json();
  const letter = await generateDisputeLetter(body);

  await prisma.document.create({
    data: {
      propertyId: body.property.id,
      type: "dispute_letter",
      title: `${body.type.replace(/_/g, " ")} — ${new Date().toLocaleDateString()}`,
      content: letter,
    },
  });

  return Response.json({ letter });
}
