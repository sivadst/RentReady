import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { propertyId, name, notes } = await req.json();

  const property = await prisma.property.findUnique({ where: { id: propertyId } });
  if (!property || property.userId !== session.user.id) {
    return Response.json({ error: "Not found or forbidden" }, { status: 403 });
  }

  const room = await prisma.room.create({
    data: { propertyId, name, notes },
  });

  return Response.json(room);
}
