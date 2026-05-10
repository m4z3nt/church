import Link from "next/link";
import { SERVICE_LIST } from "@/lib/services";

export default function HomePage() {
  return (
    <div>
      <section className="bg-gradient-to-b from-cream to-white">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-semibold text-gold-700">
            Замовте требу онлайн
          </h1>
          <p className="mt-4 text-lg text-ink/80 max-w-2xl mx-auto">
            Свічки, поминальні записки, сорокоусти та молитви в монастирях
            України та на Святій Горі Афон.
          </p>
          <div className="mt-8 flex gap-3 justify-center">
            <Link href="/services/svichka" className="btn-primary">
              Поставити свічку
            </Link>
            <Link href="/monasteries" className="btn-outline">
              Монастирі
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-semibold text-gold-700 mb-6">Послуги</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICE_LIST.map((s) => (
            <div key={s.key} className="card p-5 flex flex-col">
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="text-sm text-ink/70 mt-2 flex-1">{s.short}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-gold-700 font-semibold">
                  від {s.basePrice} ₴
                </span>
                {s.key === "svichka" ? (
                  <Link
                    href={`/services/${s.slug}`}
                    className="btn-primary text-xs"
                  >
                    Замовити
                  </Link>
                ) : (
                  <span className="text-xs text-ink/40">скоро</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
