import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const propertyId = searchParams.get("propertyId");

  if (!propertyId) return Response.json({ error: "Property ID required" }, { status: 400 });

  const issues = await prisma.issue.findMany({
    where: { propertyId, property: { userId: session.user.id } },
    include: { photos: true },
    orderBy: { createdAt: "desc" },
  });

  return Response.json(issues);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { propertyId, title, description, location, severity, reportedToLandlord } = await req.json();

  const property = await prisma.property.findUnique({ where: { id: propertyId } });
  if (!property || property.userId !== session.user.id) {
    return Response.json({ error: "Not found or forbidden" }, { status: 403 });
  }

  const issue = await prisma.issue.create({
    data: {
      propertyId,
      title,
      description,
      location,
      severity,
      reportedToLandlord,
      reportedAt: reportedToLandlord ? new Date() : null,
    },
  });

  return Response.json(issue);
}
