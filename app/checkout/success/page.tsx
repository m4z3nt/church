import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: { order?: string; session_id?: string };
}) {
  const order = searchParams.order
    ? await prisma.order.findUnique({
        where: { id: searchParams.order },
        include: { monastery: true, icon: true },
      })
    : null;

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center">
      <h1 className="text-3xl font-semibold text-gold-700">
        🕯️ Дякуємо за замовлення
      </h1>
      <p className="mt-3 text-ink/80">
        Ми отримали ваше замовлення і надіслали підтвердження на email.
      </p>
      {order && (
        <div className="card p-5 mt-6 text-left">
          <h2 className="font-semibold mb-3">Замовлення №{order.id}</h2>
          <dl className="text-sm space-y-1">
            <div className="flex justify-between">
              <dt className="text-ink/60">Послуга</dt>
              <dd>{order.service}</dd>
            </div>
            {order.monastery && (
              <div className="flex justify-between">
                <dt className="text-ink/60">Монастир</dt>
                <dd>{order.monastery.nameUk}</dd>
              </div>
            )}
            {order.icon && (
              <div className="flex justify-between">
                <dt className="text-ink/60">Ікона</dt>
                <dd>{order.icon.nameUk}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-ink/60">Сума</dt>
              <dd className="font-semibold text-gold-700">{order.price} ₴</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink/60">Статус</dt>
              <dd>{order.status}</dd>
            </div>
          </dl>
        </div>
      )}
      <p className="mt-6 italic text-gold-700">
        «Просіть, і дасться вам» (Мф. 7:7)
      </p>
      <Link href="/" className="btn-outline mt-8 inline-flex">
        На головну
      </Link>
    </div>
  );
}
