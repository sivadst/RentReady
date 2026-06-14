import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const properties = await prisma.property.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });
  return Response.json(properties);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  // Plan guard: Free tier limits to 1 property
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: { _count: { select: { properties: true } } },
  });

  if (user?.plan !== "pro" && user?._count.properties && user._count.properties >= 1) {
    return Response.json({ error: "Free tier limited to 1 property. Please upgrade." }, { status: 403 });
  }

  const data = await req.json();

  const property = await prisma.property.create({
    data: {
      userId: session.user.id,
      address: data.address,
      city: data.city,
      state: data.state,
      zip: data.zip,
      moveInDate: new Date(data.moveInDate),
      depositAmount: parseFloat(data.depositAmount) || 0,
      rentAmount: parseFloat(data.rentAmount) || 0,
      landlordName: data.landlordName,
      landlordEmail: data.landlordEmail,
      landlordPhone: data.landlordPhone,
    },
  });

  // Create default rooms
  const defaultRooms = ["Kitchen", "Living Room", "Bathroom", "Bedroom"];
  await prisma.room.createMany({
    data: defaultRooms.map((name) => ({ propertyId: property.id, name })),
  });

  return Response.json(property);
}
