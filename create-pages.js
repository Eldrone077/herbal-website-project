const fs = require('fs');
const path = require('path');

const pages = [
  {
    path: 'about',
    title: 'About Us',
    subtitle: 'Our Mission & Ethos',
    content: 'We are Verdant Apothecary, dedicated to restoring holistic health through premium botanical formulations. Our herbs are ethically sourced and clinically formulated for modern vitality.',
  },
  {
    path: 'story',
    title: 'Our Story',
    subtitle: 'Roots & Heritage',
    content: 'Born from a lineage of traditional herbalists, Verdant Apothecary merges ancient wisdom with modern clinical science to create remedies that genuinely work.',
  },
  {
    path: 'rituals',
    title: 'Rituals',
    subtitle: 'Holistic Routines',
    content: 'Discover how to integrate our botanical blends into your daily life. From morning vitality tonics to evening restorative teas, building a ritual is the key to lasting wellness.',
  },
  {
    path: 'benefits',
    title: 'Benefits',
    subtitle: 'The Power of Plants',
    content: 'Botanicals offer profound benefits ranging from stress reduction and hormonal balance to enhanced cognitive function and immune support. Explore the science behind our ingredients.',
  },
  {
    path: 'cart',
    title: 'Shopping Cart',
    subtitle: 'Your Apothecary Selections',
    content: 'Your cart is currently empty. Explore our library of botanical remedies to begin your holistic journey.',
  },
  {
    path: 'vitality',
    title: 'Vitality & Libido',
    subtitle: 'Awaken Natural Energy',
    content: 'Formulated with potent adaptogens like Maca and Panax Ginseng, our vitality blends are designed to restore natural energy reserves, enhance stamina, and support sexual wellness without the crash of synthetic stimulants.',
  },
  {
    path: 'stress-relief',
    title: 'Stress Relief',
    subtitle: 'Calm the Nervous System',
    content: 'In our fast-paced world, chronic stress depletes our reserves. Our soothing blends feature Ashwagandha, Chamomile, and Holy Basil to lower cortisol, reduce anxiety, and promote profound calm and mental clarity.',
  },
  {
    path: 'hormonal-balance',
    title: 'Hormonal Balance',
    subtitle: 'Systemic Alignment',
    content: 'Your endocrine system orchestrates your entire well-being. Our targeted tonics are designed to align your hormones, ease natural transitions, and provide foundational support for mood and physical balance.',
  },
  {
    path: 'digestion',
    title: 'Digestion & Gut Health',
    subtitle: 'The Root of Wellness',
    content: 'A healthy microbiome is the foundation of vitality. Support your digestive tract and optimize nutrient absorption with our gentle, soothing botanicals like Peppermint, Ginger, and Slippery Elm.',
  },
  {
    path: 'sleep',
    title: 'Rest & Sleep',
    subtitle: 'Deep Restoration',
    content: 'True healing happens when we rest. Our sleep formulations utilize organic Egyptian Chamomile, Valerian Root, and Passionflower to soothe the nervous system and prepare the body for deep, restorative sleep.',
  }
];

const template = (title, subtitle, content) => `import Link from 'next/link';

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
        <div className="w-full max-w-3xl flex flex-col bg-surface-bright rounded-[16px] shadow-ambient-md overflow-hidden relative p-12 text-center">
          <span className="material-symbols-outlined text-primary mb-6" style={{ fontSize: '48px' }}>eco</span>
          <h1 className="font-display-md text-display-md text-primary mb-2">${title}</h1>
          <p className="font-label-lg text-label-lg text-secondary uppercase tracking-widest mb-8">${subtitle}</p>
          <div className="w-16 h-1 bg-surface-variant mx-auto mb-8"></div>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed max-w-2xl mx-auto">
            ${content}
          </p>
          <div className="mt-12 pt-8 border-t border-surface-variant flex justify-center gap-4">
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
`;

const appDir = path.join(__dirname, 'app');

pages.forEach(page => {
  const pageDir = path.join(appDir, page.path);
  if (!fs.existsSync(pageDir)) {
    fs.mkdirSync(pageDir, { recursive: true });
  }
  fs.writeFileSync(path.join(pageDir, 'page.tsx'), template(page.title, page.subtitle, page.content));
  console.log('Created:', page.path);
});
