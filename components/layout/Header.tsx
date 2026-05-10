"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export function Header() {
  const items = useCart((s) => s.items);
  return (
    <header className="border-b border-gold-600/20 bg-cream/80 backdrop-blur sticky top-0 z-30">
      <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold text-gold-700">
          🕯️ СвятаТреба
        </Link>
        <nav className="hidden md:flex gap-6 text-sm">
          <Link href="/services/svichka" className="hover:text-gold-700">
            Послуги
          </Link>
          <Link href="/monasteries" className="hover:text-gold-700">
            Монастирі
          </Link>
        </nav>
        <Link href="/cart" className="btn-outline">
          Кошик{items.length ? ` · ${items.length}` : ""}
        </Link>
      </div>
    </header>
  );
}
