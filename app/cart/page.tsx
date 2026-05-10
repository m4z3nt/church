"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export default function CartPage() {
  const items = useCart((s) => s.items);
  const remove = useCart((s) => s.remove);
  const total = useCart((s) => s.total());

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-3xl font-semibold text-gold-700">Кошик порожній</h1>
        <p className="mt-2 text-ink/70">
          Оберіть требу, щоб додати її до замовлення.
        </p>
        <Link href="/services/svichka" className="btn-primary mt-6 inline-flex">
          Поставити свічку
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-semibold text-gold-700 mb-6">Кошик</h1>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.id} className="card p-4 flex justify-between gap-4">
            <div className="text-sm">
              <div className="font-semibold">{item.serviceTitle}</div>
              {item.monasteryName && (
                <div className="text-ink/70">{item.monasteryName}</div>
              )}
              {item.iconName && (
                <div className="text-ink/60 text-xs">
                  Перед іконою: {item.iconName}
                </div>
              )}
              <div className="text-ink/60 text-xs mt-1">
                {item.intentionType === "health" ? "За здоров'я" : "За упокій"}
                {" · "}
                {item.names.join(", ")}
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="font-semibold text-gold-700">{item.price} ₴</div>
              <button
                onClick={() => remove(item.id)}
                className="text-xs text-ink/50 hover:text-gold-700 mt-1"
              >
                Видалити
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center justify-between border-t border-gold-600/20 pt-4">
        <span className="text-lg">Разом</span>
        <span className="text-2xl font-semibold text-gold-700">{total} ₴</span>
      </div>
      <Link href="/checkout" className="btn-primary mt-6 w-full">
        Оформити замовлення
      </Link>
    </div>
  );
}
