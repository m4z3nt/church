"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { NameInput } from "./NameInput";
import { useCart } from "@/lib/cart";
import { SERVICES } from "@/lib/services";

type Icon = {
  id: string;
  nameUk: string;
  photo: string | null;
};

type Monastery = {
  id: string;
  slug: string;
  nameUk: string;
  location: string;
  type: string;
  photo: string | null;
  icons: Icon[];
};

export function SvichkaForm({ monasteries }: { monasteries: Monastery[] }) {
  const router = useRouter();
  const add = useCart((s) => s.add);
  const service = SERVICES.svichka;

  const [monasteryId, setMonasteryId] = useState<string>(
    monasteries[0]?.id ?? ""
  );
  const [iconId, setIconId] = useState<string>(
    monasteries[0]?.icons[0]?.id ?? ""
  );
  const [intentionType, setIntentionType] = useState<"health" | "repose">(
    "health"
  );
  const [names, setNames] = useState<string[]>([]);
  const [comment, setComment] = useState("");

  const selectedMonastery = useMemo(
    () => monasteries.find((m) => m.id === monasteryId),
    [monasteries, monasteryId]
  );
  const selectedIcon = useMemo(
    () => selectedMonastery?.icons.find((i) => i.id === iconId),
    [selectedMonastery, iconId]
  );

  const price = service.basePrice * Math.max(1, names.length);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMonastery || !selectedIcon || names.length === 0) return;
    add({
      service: "svichka",
      serviceTitle: service.title,
      monasteryId: selectedMonastery.id,
      monasteryName: selectedMonastery.nameUk,
      iconId: selectedIcon.id,
      iconName: selectedIcon.nameUk,
      intentionType,
      names,
      comment: comment.trim() || undefined,
      price,
    });
    router.push("/cart");
  };

  return (
    <form onSubmit={onSubmit} className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <section className="card p-5">
          <h3 className="font-semibold mb-3">1. Оберіть монастир</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {monasteries.map((m) => (
              <label
                key={m.id}
                className={`flex gap-3 rounded-md border p-3 cursor-pointer ${
                  monasteryId === m.id
                    ? "border-gold-600 bg-gold-50"
                    : "border-gold-600/20"
                }`}
              >
                <input
                  type="radio"
                  name="monastery"
                  className="mt-1"
                  checked={monasteryId === m.id}
                  onChange={() => {
                    setMonasteryId(m.id);
                    setIconId(m.icons[0]?.id ?? "");
                  }}
                />
                <div>
                  <div className="font-medium">{m.nameUk}</div>
                  <div className="text-xs text-ink/60">{m.location}</div>
                </div>
              </label>
            ))}
          </div>
        </section>

        {selectedMonastery && (
          <section className="card p-5">
            <h3 className="font-semibold mb-3">2. Оберіть ікону</h3>
            <div className="grid sm:grid-cols-3 gap-3">
              {selectedMonastery.icons.map((ic) => (
                <button
                  key={ic.id}
                  type="button"
                  onClick={() => setIconId(ic.id)}
                  className={`rounded-md border p-3 text-left ${
                    iconId === ic.id
                      ? "border-gold-600 bg-gold-50"
                      : "border-gold-600/20"
                  }`}
                >
                  {ic.photo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={ic.photo}
                      alt={ic.nameUk}
                      className="w-full h-28 object-cover rounded mb-2"
                    />
                  )}
                  <div className="text-sm font-medium">{ic.nameUk}</div>
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="card p-5 space-y-4">
          <h3 className="font-semibold">3. Деталі</h3>
          <div className="flex gap-3">
            {(["health", "repose"] as const).map((t) => (
              <label
                key={t}
                className={`flex-1 rounded-md border p-3 text-center cursor-pointer ${
                  intentionType === t
                    ? "border-gold-600 bg-gold-50"
                    : "border-gold-600/20"
                }`}
              >
                <input
                  type="radio"
                  className="hidden"
                  checked={intentionType === t}
                  onChange={() => setIntentionType(t)}
                />
                {t === "health" ? "За здоров'я" : "За упокій"}
              </label>
            ))}
          </div>
          <NameInput value={names} onChange={setNames} />
          <div>
            <label className="block text-sm font-medium mb-1">
              Коментар (необов'язково)
            </label>
            <textarea
              className="input min-h-[80px]"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </div>
        </section>
      </div>

      <aside className="card p-5 h-fit sticky top-24">
        <h3 className="font-semibold mb-3">Підсумок</h3>
        <dl className="text-sm space-y-2">
          <div className="flex justify-between">
            <dt className="text-ink/60">Послуга</dt>
            <dd>{service.title}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink/60">Монастир</dt>
            <dd className="text-right">{selectedMonastery?.nameUk ?? "—"}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink/60">Ікона</dt>
            <dd className="text-right">{selectedIcon?.nameUk ?? "—"}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink/60">Імен</dt>
            <dd>{names.length}</dd>
          </div>
          <div className="flex justify-between border-t border-gold-600/20 pt-2 mt-2 text-base">
            <dt className="font-semibold">Разом</dt>
            <dd className="font-semibold text-gold-700">{price} ₴</dd>
          </div>
        </dl>
        <button
          type="submit"
          className="btn-primary w-full mt-4 disabled:opacity-40"
          disabled={!selectedIcon || names.length === 0}
        >
          Додати в кошик
        </button>
        {names.length === 0 && (
          <p className="text-xs text-ink/50 mt-2">
            Додайте хоча б одне ім'я для поминання.
          </p>
        )}
      </aside>
    </form>
  );
}
