export function Footer() {
  return (
    <footer className="border-t border-gold-600/20 bg-cream/60 mt-16">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-ink/70 flex flex-col md:flex-row justify-between gap-2">
        <p>© {new Date().getFullYear()} СвятаТреба. Усі права захищено.</p>
        <p>«Просіть, і дасться вам» (Мф. 7:7)</p>
      </div>
    </footer>
  );
}
