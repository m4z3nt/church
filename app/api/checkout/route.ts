import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { stripe, isStripeConfigured } from "@/lib/stripe";
import { sendOrderConfirmation } from "@/lib/email";
import type { CartItem } from "@/lib/cart";

type Body = {
  email: string;
  phone?: string;
  items: CartItem[];
};

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.email || !body.items?.length) {
    return NextResponse.json(
      { error: "Email та хоча б один товар обов'язкові" },
      { status: 400 }
    );
  }

  // Create orders (pending). One DB row per cart item — keeps fulfilment simple.
  const orders = await prisma.$transaction(
    body.items.map((item) =>
      prisma.order.create({
        data: {
          email: body.email,
          phone: body.phone,
          service: item.service,
          monasteryId: item.monasteryId,
          iconId: item.iconId,
          names: JSON.stringify(item.names),
          intentionType: item.intentionType,
          durationDays: item.durationDays,
          comment: item.comment,
          price: item.price,
          status: "pending",
        },
        include: { monastery: true, icon: true },
      })
    )
  );

  const total = orders.reduce((s, o) => s + o.price, 0);
  const orderIds = orders.map((o) => o.id);

  // Stripe path
  if (isStripeConfigured() && stripe) {
    const appUrl =
      process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: body.email,
      line_items: body.items.map((item) => ({
        quantity: 1,
        price_data: {
          currency: "uah",
          unit_amount: Math.round(item.price * 100),
          product_data: {
            name: `${item.serviceTitle}${
              item.monasteryName ? ` — ${item.monasteryName}` : ""
            }`,
            description: item.iconName ?? undefined,
          },
        },
      })),
      success_url: `${appUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}&order=${orderIds[0]}`,
      cancel_url: `${appUrl}/cart`,
      metadata: { orderIds: orderIds.join(",") },
    });

    await prisma.order.updateMany({
      where: { id: { in: orderIds } },
      data: { paymentMethod: "stripe", paymentId: session.id },
    });

    return NextResponse.json({ url: session.url, orderIds, total });
  }

  // Fallback when Stripe isn't configured: mark paid immediately (dev only)
  // so the flow can be exercised end-to-end without keys.
  await prisma.order.updateMany({
    where: { id: { in: orderIds } },
    data: { status: "paid", paymentMethod: "dev-fallback" },
  });

  for (const order of orders) {
    await sendOrderConfirmation(body.email, {
      id: order.id,
      serviceTitle: body.items.find((i) => i.service === order.service)?.serviceTitle ?? order.service,
      monasteryName: order.monastery?.nameUk,
      iconName: order.icon?.nameUk,
      names: JSON.parse(order.names),
      intentionType: order.intentionType as "health" | "repose",
      price: order.price,
    });
  }

  return NextResponse.json({ orderId: orderIds[0], orderIds, total });
}
