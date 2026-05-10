import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { sendOrderConfirmation } from "@/lib/email";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) {
    return NextResponse.json({ error: "Stripe not configured" }, { status: 500 });
  }

  const sig = req.headers.get("stripe-signature");
  if (!sig) return NextResponse.json({ error: "No signature" }, { status: 400 });

  const raw = await req.text();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(raw, sig, secret);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Invalid signature";
    return NextResponse.json({ error: msg }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const orderIds = session.metadata?.orderIds?.split(",") ?? [];

    if (orderIds.length > 0) {
      await prisma.order.updateMany({
        where: { id: { in: orderIds } },
        data: { status: "paid" },
      });

      const orders = await prisma.order.findMany({
        where: { id: { in: orderIds } },
        include: { monastery: true, icon: true },
      });

      for (const order of orders) {
        await sendOrderConfirmation(order.email, {
          id: order.id,
          serviceTitle: order.service,
          monasteryName: order.monastery?.nameUk,
          iconName: order.icon?.nameUk,
          names: JSON.parse(order.names),
          intentionType: order.intentionType as "health" | "repose",
          price: order.price,
        });
      }
    }
  }

  return NextResponse.json({ received: true });
}
