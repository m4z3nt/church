import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function MonasteriesPage() {
  const monasteries = await prisma.monastery.findMany({
    where: { isActive: true },
    include: { _count: { select: { icons: true } } },
    orderBy: { nameUk: "asc" },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold text-gold-700 mb-6">Монастирі</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {monasteries.map((m) => (
          <Link
            key={m.id}
            href={`/monasteries/${m.slug}`}
            className="card overflow-hidden hover:shadow-md transition-shadow"
          >
            {m.photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={m.photo}
                alt={m.nameUk}
                className="w-full h-44 object-cover"
              />
            )}
            <div className="p-4">
              <div className="text-xs uppercase tracking-wider text-gold-700">
                {m.type === "athos" ? "Свята Гора Афон" : m.type}
              </div>
              <h2 className="font-semibold mt-1">{m.nameUk}</h2>
              <p className="text-sm text-ink/60 mt-1">{m.location}</p>
              <p className="text-xs text-ink/50 mt-2">
                {m._count.icons} ікон для замовлення
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
