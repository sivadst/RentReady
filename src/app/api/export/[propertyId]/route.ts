import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { renderToStream } from "@react-pdf/renderer";
import { EvidenceReport } from "@/components/export/EvidenceReport";
import { getPhotoUrl } from "@/lib/r2";

export async function GET(req: Request, { params }: { params: { propertyId: string } }) {
  const session = await getServerSession(authOptions);
  if (!session) return new Response("Unauthorized", { status: 401 });

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (user?.plan !== "pro") {
    return new Response(JSON.stringify({ error: "upgrade_required" }), { status: 403 });
  }

  const property = await prisma.property.findUnique({
    where: { id: params.propertyId, userId: session.user.id },
    include: {
      rooms: { include: { photos: true } },
      issues: { include: { photos: true }, orderBy: { createdAt: "desc" } }
    }
  });

  if (!property) return new Response("Not found", { status: 404 });

  // Resolve R2 URLs for PDF rendering
  for (const room of property.rooms) {
    for (const photo of room.photos) {
      if (!photo.url && photo.r2Key) {
        photo.url = await getPhotoUrl(photo.r2Key);
      }
    }
  }

  for (const issue of property.issues) {
    for (const photo of issue.photos) {
      if (!photo.url && photo.r2Key) {
        photo.url = await getPhotoUrl(photo.r2Key);
      }
    }
  }

  try {
    const stream = await renderToStream(EvidenceReport({ property, rooms: property.rooms, issues: property.issues }));
    return new Response(stream as any, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="RentReady_Evidence_${property.id}.pdf"`,
      },
    });
  } catch (error) {
    console.error("PDF generation failed", error);
    return new Response("Failed to generate PDF", { status: 500 });
  }
}
