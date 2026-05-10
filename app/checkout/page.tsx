"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/cart";

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCart((s) => s.items);
  const total = useCart((s) => s.total());
  const clear = useCart((s) => s.clear);

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-3xl font-semibold text-gold-700">
          Немає замовлень
        </h1>
        <Link href="/services/svichka" className="btn-primary mt-6 inline-flex">
          До послуг
        </Link>
      </div>
    );
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, phone, items }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Помилка");

      if (data.url) {
        clear();
        window.location.href = data.url;
      } else if (data.orderId) {
        clear();
        router.push(`/checkout/success?order=${data.orderId}`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Сталася помилка");
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-semibold text-gold-700 mb-6">
        Оформлення замовлення
      </h1>
      <form onSubmit={onSubmit} className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 card p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              required
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ви@example.com"
            />
            <p className="text-xs text-ink/50 mt-1">
              На цю адресу прийде підтвердження і фото-звіт після виконання.
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Телефон (необов'язково)
            </label>
            <input
              type="tel"
              className="input"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+380..."
            />
          </div>
        </div>

        <aside className="card p-5 h-fit">
          <h3 className="font-semibold mb-3">У замовленні</h3>
          <ul className="text-sm space-y-2">
            {items.map((i) => (
              <li key={i.id} className="flex justify-between">
                <span>{i.serviceTitle}</span>
                <span>{i.price} ₴</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-gold-600/20 mt-3 pt-3 flex justify-between font-semibold">
            <span>Разом</span>
            <span className="text-gold-700">{total} ₴</span>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full mt-4 disabled:opacity-40"
          >
            {submitting ? "Створюємо…" : "Оплатити"}
          </button>
          {error && <p className="text-xs text-red-600 mt-2">{error}</p>}
        </aside>
      </form>
    </div>
  );
}
