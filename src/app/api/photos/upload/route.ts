import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getUploadUrl } from "@/lib/r2";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const { filename, roomId, issueId } = await req.json();
    if (!filename) {
      return Response.json({ error: "Filename is required" }, { status: 400 });
    }

    // Check free tier limits if they are adding a general photo (we might want a more complex check here)
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: {
        properties: {
          include: { rooms: { include: { photos: true } }, issues: { include: { photos: true } } }
        }
      }
    });

    if (user?.plan !== "pro") {
      let photoCount = 0;
      user?.properties.forEach((p: any) => {
        p.rooms.forEach((r: any) => { photoCount += r.photos.length; });
        p.issues.forEach((i: any) => { photoCount += i.photos.length; });
      });

      if (photoCount >= 30) {
        return Response.json({ error: "Free tier photo limit reached (30)." }, { status: 403 });
      }
    }

    const { url, key } = await getUploadUrl(session.user.id, filename);

    // Save Photo record with key (url filled after upload confirms, or set to key to resolve later)
    const photo = await prisma.photo.create({
      data: {
        r2Key: key,
        url: "", // The frontend should update this once upload is complete, or we use getPhotoUrl dynamically
        roomId,
        issueId,
        takenAt: new Date()
      },
    });

    return Response.json({ uploadUrl: url, photoId: photo.id, key });
  } catch (error) {
    console.error("Photo upload error:", error);
    return Response.json({ error: "Failed to generate upload URL" }, { status: 500 });
  }
}
