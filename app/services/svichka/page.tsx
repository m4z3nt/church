import { prisma } from "@/lib/prisma";
import { SvichkaForm } from "@/components/services/SvichkaForm";
import { SERVICES } from "@/lib/services";

export const dynamic = "force-dynamic";

export default async function SvichkaPage() {
  const monasteries = await prisma.monastery.findMany({
    where: { isActive: true },
    include: { icons: true },
    orderBy: { createdAt: "asc" },
  });

  const service = SERVICES.svichka;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold text-gold-700">
          {service.title}
        </h1>
        <p className="text-ink/70 mt-2 max-w-2xl">{service.description}</p>
      </header>
      <SvichkaForm
        monasteries={monasteries.map((m) => ({
          id: m.id,
          slug: m.slug,
          nameUk: m.nameUk,
          location: m.location,
          type: m.type,
          photo: m.photo,
          icons: m.icons.map((i) => ({
            id: i.id,
            nameUk: i.nameUk,
            photo: i.photo,
          })),
        }))}
      />
    </div>
  );
}
