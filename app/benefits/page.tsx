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
        <div className="w-full max-w-5xl flex flex-col bg-surface-bright rounded-[16px] shadow-ambient-md overflow-hidden relative p-8 md:p-16">
          <div className="text-center">
            <span className="material-symbols-outlined text-primary mb-6" style={{ fontSize: '48px' }}>spa</span>
            <h1 className="font-display-md text-display-md text-primary mb-2">Benefits of Verdant Apothecary Products</h1>
            <p className="font-label-lg text-label-lg text-secondary uppercase tracking-widest mb-8">The Power of Plants</p>
            <div className="w-16 h-1 bg-surface-variant mx-auto mb-12"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 text-left">
            <div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">Rooted in Tradition, Backed by Science</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Every remedy carries the weight of generations of herbal knowledge, refined through real-world use long before modern labs existed. We pair that inherited wisdom with current research and quality testing, so you get the best of both worlds: time-tested botanical insight and verifiable, modern accountability.
              </p>
            </div>
            
            <div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">Pure, Transparent Ingredients</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                No hidden fillers, no vague "proprietary blends" used to mask low-quality ingredients. Every product lists exactly what's inside and in what quantity, so you always know what you're putting into your body.
              </p>
            </div>

            <div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">Potency You Can Feel</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Sourcing matters. We prioritize high-quality botanicals harvested at peak potency, processed to preserve their natural compounds, rather than mass-produced fillers that dilute effectiveness.
              </p>
            </div>

            <div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">Holistic, Whole-Body Support</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Rather than chasing a single symptom, our formulations are designed to support the body's natural balance, whether that's calming the nervous system, supporting digestion, boosting immunity, or improving sleep quality.
              </p>
            </div>

            <div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">Sustainably and Ethically Sourced</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                We work with growers and suppliers who share our respect for the land, ensuring our botanicals are cultivated responsibly, without compromising the ecosystems they come from.
              </p>
            </div>

            <div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">Free From Unnecessary Additives</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                No artificial preservatives, synthetic dyes, or unnecessary chemical processing. Just clean, plant-based formulations the way nature intended.
              </p>
            </div>

            <div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">Trusted Across Generations</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Our recipes aren't experiments, they're refinements of remedies that have supported families for generations, now elevated with modern formulation standards for consistency and safety.
              </p>
            </div>

            <div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">Accessible Wellness</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Good herbal care shouldn't be complicated or exclusive. Our products are designed to fit easily into daily routines, whether you're new to herbalism or have relied on it for years.
              </p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <h2 className="font-headline-md text-headline-md text-primary mb-8 border-t border-surface-variant pt-16">Explore Targeted Benefits</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/vitality" className="px-6 py-3 bg-surface-container-low border border-outline-variant text-primary rounded-full hover:bg-surface-variant transition-colors">
                Vitality
              </Link>
              <Link href="/stress-relief" className="px-6 py-3 bg-surface-container-low border border-outline-variant text-primary rounded-full hover:bg-surface-variant transition-colors">
                Stress Relief
              </Link>
              <Link href="/hormonal-balance" className="px-6 py-3 bg-surface-container-low border border-outline-variant text-primary rounded-full hover:bg-surface-variant transition-colors">
                Hormonal Balance
              </Link>
              <Link href="/digestion" className="px-6 py-3 bg-surface-container-low border border-outline-variant text-primary rounded-full hover:bg-surface-variant transition-colors">
                Digestion
              </Link>
              <Link href="/sleep" className="px-6 py-3 bg-surface-container-low border border-outline-variant text-primary rounded-full hover:bg-surface-variant transition-colors">
                Sleep
              </Link>
            </div>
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
