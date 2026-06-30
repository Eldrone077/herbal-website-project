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
        <div className="w-full max-w-4xl flex flex-col bg-surface-bright rounded-[16px] shadow-ambient-md overflow-hidden relative p-8 md:p-16 text-center">
          <span className="material-symbols-outlined text-primary mb-6" style={{ fontSize: '48px' }}>eco</span>
          <h1 className="font-display-md text-display-md text-primary mb-2">Our Story</h1>
          <p className="font-label-lg text-label-lg text-secondary uppercase tracking-widest mb-8">Roots & Heritage</p>
          
          <p className="font-headline-sm text-headline-sm text-primary max-w-3xl mx-auto mb-10 leading-snug">
            Where ancestral herbal knowledge meets modern science. Verdant Apothecary crafts remedies grounded in generations of tradition and validated by clinical rigor, because genuine wellness shouldn't have to choose between old wisdom and new evidence.
          </p>

          <div className="w-16 h-1 bg-surface-variant mx-auto mb-10"></div>
          
          <div className="text-left font-body-lg text-body-lg text-on-surface-variant leading-relaxed max-w-3xl mx-auto space-y-6 mb-12">
            <p>
              Verdant Apothecary was born from a lineage of traditional herbalists, merging ancient wisdom with modern clinical science to create remedies that genuinely work. For generations, knowledge of roots, leaves, and botanicals passed from hand to hand, refined through observation and necessity long before clinical trials existed to confirm what practitioners already understood. 
            </p>
            <p>
              Today, that inherited wisdom meets rigorous testing and evidence-based formulation, so every blend honors tradition while meeting modern standards for safety and efficacy. Each remedy is the product of careful sourcing, transparent ingredient lists, and a commitment to potency over filler. The goal isn't to follow wellness trends but to offer something durable: plant-based care rooted in both heritage and proof.
            </p>
          </div>

          <div className="bg-surface-container-low p-8 md:p-10 rounded-xl border border-outline-variant max-w-3xl mx-auto mb-8">
            <h2 className="font-label-lg text-label-lg text-primary uppercase tracking-widest mb-4">Our Mission</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed text-center">
              At Verdant Apothecary, we believe the best remedies aren't invented, they're remembered and refined. Our formulations draw on herbal traditions passed down through generations, paired with contemporary research to ensure every product is both authentic and effective. We're committed to sourcing high-quality botanicals, maintaining transparency in our process, and creating remedies people can trust, not just believe in.
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-surface-variant flex justify-center gap-4">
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
