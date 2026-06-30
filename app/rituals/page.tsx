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
            <span className="material-symbols-outlined text-primary mb-6" style={{ fontSize: '48px' }}>eco</span>
            <h1 className="font-display-md text-display-md text-primary mb-2">Rituals for Everyday Wellness</h1>
            <p className="font-label-lg text-label-lg text-secondary uppercase tracking-widest mb-8">Holistic Routines</p>
            <div className="w-16 h-1 bg-surface-variant mx-auto mb-12"></div>
          </div>

          <div className="space-y-12 text-left max-w-3xl mx-auto">
            <section>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-4 border-b border-surface-variant pb-2">Morning: The First Ritual</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Before the day pulls you in a dozen directions, a quiet cup of herbal tea or a few drops of tincture can be a moment of intention. Many of our blends are crafted to gently energize, supporting focus and clarity without the jitters of caffeine, so your morning starts grounded rather than rushed.
              </p>
            </section>
            
            <section>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-4 border-b border-surface-variant pb-2">Midday: A Pause to Reset</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Somewhere between meetings, errands, and to-do lists, the body asks for a breath. A digestive bitters blend before lunch, or a calming herbal infusion during an afternoon lull, can become a small but meaningful checkpoint, a reminder to slow down even when the day doesn't.
              </p>
            </section>

            <section>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-4 border-b border-surface-variant pb-2">Evening: Winding Down</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                As the day softens, so should your routine. A warm cup of chamomile, valerian, or lavender-infused tea in the evening signals to the body that it's time to release tension and prepare for rest. This is where ritual becomes restoration, transforming an ordinary moment into a deliberate act of self-care.
              </p>
            </section>

            <section>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-4 border-b border-surface-variant pb-2">Weekly Rhythms</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Beyond daily habits, certain remedies, like immune-supporting tonics or adaptogenic blends, fit naturally into a weekly rhythm, offering deeper, cumulative support for the body's resilience over time.
              </p>
            </section>

            <section>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-4 border-b border-surface-variant pb-2">Why Ritual Matters</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Herbalism has always been about more than ingredients, it's about consistency, presence, and connection to a practice older than ourselves. When you incorporate Verdant Apothecary into your routine, you're not just taking a supplement, you're participating in a tradition that values intention as much as the remedy itself.
              </p>
            </section>

            <section>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-4 border-b border-surface-variant pb-2">Making It Your Own</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                There's no single "right way" to build your ritual. Some people prefer tea ceremonies that take fifteen quiet minutes; others fold a tincture into an already-packed morning. What matters is consistency, returning to the practice daily so your body can experience cumulative benefit, not just a one-time effect.
              </p>
            </section>
          </div>

          <div className="mt-16 pt-8 border-t border-surface-variant flex justify-center gap-4">
            <Link href="/library" className="px-8 py-4 bg-primary text-on-primary rounded-lg font-label-md uppercase tracking-wider hover:bg-primary-container transition-all">
              Explore Library
            </Link>
            <Link href="/" className="px-8 py-4 bg-transparent text-primary border border-secondary rounded-lg font-label-md uppercase tracking-wider hover:bg-surface-variant transition-all">
              Return Home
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
