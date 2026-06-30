import Link from 'next/link';

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <header className="w-full top-0 sticky z-50 bg-surface shadow-ambient-sm transition-all duration-300">
        <div className="flex justify-between items-center px-gutter py-4 max-w-container-max mx-auto">
          <Link href="/" className="font-headline-md text-headline-md font-semibold text-primary tracking-tight">
            Verdant Apothecary
          </Link>
          <nav className="hidden md:flex items-center gap-md font-label-md text-label-md">
            <Link className="text-on-surface-variant hover:text-primary transition-colors" href="/library">Shop</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors" href="/rituals">Rituals</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors" href="/benefits">Benefits</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors" href="/about">About</Link>
          </nav>
          <div className="flex items-center gap-sm text-primary">
            <Link href="/cart" className="p-2 hover:bg-surface-variant rounded-full transition-colors">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>shopping_bag</span>
            </Link>
            <Link href="/login" className="p-2 hover:bg-surface-variant rounded-full transition-colors">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>person</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center py-xl px-gutter relative z-10">
        <div className="w-full max-w-4xl flex flex-col bg-surface-bright rounded-[16px] shadow-ambient-md overflow-hidden relative p-8 md:p-16">
          <div className="text-center">
            <span className="material-symbols-outlined text-primary mb-6" style={{ fontSize: '48px' }}>bolt</span>
            <h1 className="font-display-md text-display-md text-primary mb-2">Vitality</h1>
            <p className="font-label-lg text-label-lg text-secondary uppercase tracking-widest mb-8">Sustainable Energy</p>
            <div className="w-16 h-1 bg-surface-variant mx-auto mb-10"></div>
          </div>
          
          <div className="text-left font-body-lg text-body-lg text-on-surface-variant leading-relaxed max-w-3xl mx-auto space-y-6 mb-12">
            <p>
              True vitality isn't about pushing through exhaustion with caffeine and willpower, it's about restoring the body's natural energy systems so stamina becomes sustainable rather than borrowed. Our vitality-focused formulations draw on adaptogenic herbs and energizing botanicals traditionally used to support stamina, mental clarity, and resilience against daily fatigue.
            </p>
            <p>
              Rather than offering a temporary spike followed by a crash, these blends are designed to work with the body's own rhythms, supporting healthy energy metabolism, circulation, and nutrient absorption over time. Many vitality herbs also carry a long history of use in supporting immune resilience, meaning the same blend that helps you feel more energized during the day may also be quietly reinforcing your body's defenses.
            </p>
            <p>
              This is energy support built for real life: mornings that start clear, afternoons that don't crash, and a baseline of resilience that compounds the more consistently it's used.
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-surface-variant flex justify-center gap-4">
            <Link href="/library" className="px-8 py-4 bg-primary text-on-primary rounded-lg font-label-md uppercase tracking-wider hover:bg-primary-container transition-all">
              Explore Library
            </Link>
            <Link href="/benefits" className="px-8 py-4 bg-transparent text-primary border border-secondary rounded-lg font-label-md uppercase tracking-wider hover:bg-surface-variant transition-all">
              Back to Benefits
            </Link>
          </div>
        </div>
      </main>

      <footer className="w-full bg-surface-container-low mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center px-gutter py-lg max-w-container-max mx-auto gap-md">
          <div className="font-headline-sm text-headline-sm text-primary">Verdant Apothecary</div>
          <div className="font-body-md text-body-md text-secondary text-center md:text-right">
            © 2024 Verdant Apothecary. Grown with Intention.
          </div>
        </div>
      </footer>
    </div>
  );
}
