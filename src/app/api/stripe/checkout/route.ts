import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });

  const returnUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  let customerId = user?.stripeCustomerId;

  if (!customerId && user?.email) {
    const customer = await stripe.customers.create({ email: user.email });
    customerId = customer.id;
    await prisma.user.update({ where: { id: user.id }, data: { stripeCustomerId: customerId } });
  }

  // If already pro, go to customer portal
  if (user?.plan === "pro" && customerId) {
    const portalSession = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${returnUrl}/settings`,
    });
    return Response.json({ url: portalSession.url });
  }

  // Go to checkout
  const checkoutSession = await stripe.checkout.sessions.create({
    customer: customerId || undefined,
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [
      {
        price: process.env.STRIPE_PRO_PRICE_ID || "price_mock",
        quantity: 1,
      },
    ],
    success_url: `${returnUrl}/settings?success=true`,
    cancel_url: `${returnUrl}/settings?canceled=true`,
    metadata: {
      userId: session.user.id,
    },
  });

  return Response.json({ url: checkoutSession.url });
}
