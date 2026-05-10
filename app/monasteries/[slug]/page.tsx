import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function MonasteryPage({
  params,
}: {
  params: { slug: string };
}) {
  const monastery = await prisma.monastery.findUnique({
    where: { slug: params.slug },
    include: { icons: true },
  });

  if (!monastery) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-8">
        {monastery.photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={monastery.photo}
            alt={monastery.nameUk}
            className="w-full h-72 object-cover rounded-lg mb-6"
          />
        )}
        <div className="text-xs uppercase tracking-wider text-gold-700">
          {monastery.type === "athos" ? "Свята Гора Афон" : monastery.type}
        </div>
        <h1 className="text-3xl font-semibold text-gold-700 mt-1">
          {monastery.nameUk}
        </h1>
        <p className="text-ink/60 mt-1">{monastery.location}</p>
        {monastery.description && (
          <p className="mt-4 text-ink/80 max-w-3xl">{monastery.description}</p>
        )}
        <div className="mt-6">
          <Link href="/services/svichka" className="btn-primary">
            Поставити свічку тут
          </Link>
        </div>
      </header>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Святині та ікони</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {monastery.icons.map((ic) => (
            <div key={ic.id} className="card overflow-hidden">
              {ic.photo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={ic.photo}
                  alt={ic.nameUk}
                  className="w-full h-44 object-cover"
                />
              )}
              <div className="p-4">
                <h3 className="font-medium">{ic.nameUk}</h3>
                {ic.feastDay && (
                  <p className="text-xs text-ink/60 mt-1">
                    Свято: {ic.feastDay}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
