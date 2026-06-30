import parse, { domToReact } from 'html-react-parser';
import Link from 'next/link';
import Image from 'next/image';

const htmlContent = `

<!-- TopNavBar -->
<header class="w-full top-0 sticky z-50 bg-surface dark:bg-inverse-surface shadow-ambient-sm transition-all duration-300">
<div class="flex justify-between items-center px-gutter py-4 max-w-container-max mx-auto">
<div class="font-headline-md text-headline-md font-semibold text-primary dark:text-primary-fixed-dim tracking-tight">
                Verdant Apothecary
            </div>
<nav class="hidden md:flex items-center gap-md font-label-md text-label-md">
<!-- Transactional Page: Nav links are inactive -->
<a class="text-on-surface-variant dark:text-on-secondary-fixed-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors duration-300 cursor-pointer active:scale-95" href="/library">Shop</a>
<a class="text-on-surface-variant dark:text-on-secondary-fixed-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors duration-300 cursor-pointer active:scale-95" href="/library">Library</a>
<a class="text-on-surface-variant dark:text-on-secondary-fixed-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors duration-300 cursor-pointer active:scale-95" href="/rituals">Rituals</a>
<a class="text-on-surface-variant dark:text-on-secondary-fixed-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors duration-300 cursor-pointer active:scale-95" href="/about">About</a>
</nav>
<div class="flex items-center gap-sm text-primary dark:text-primary-fixed-dim">
<Link href="/cart" class="p-2 hover:bg-surface-variant rounded-full transition-colors cursor-pointer active:scale-95 flex items-center">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">shopping_bag</span>
</Link>
<Link href="/login" class="p-2 bg-surface-variant rounded-full transition-colors cursor-pointer active:scale-95 flex items-center">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">person</span>
</Link>
</div>
</div>
</header>
<!-- Main Content -->
<main class="flex-grow flex items-center justify-center py-xl px-gutter relative z-10">
<div class="w-full max-w-[1000px] flex flex-col md:flex-row bg-surface-bright rounded-[16px] shadow-ambient-md overflow-hidden relative">
<!-- Form Section -->
<div class="w-full md:w-1/2 p-lg md:p-xl flex flex-col justify-center bg-surface-bright z-10">
<div class="mb-lg text-center md:text-left">
<h1 class="font-headline-md text-headline-md text-primary mb-2">Join the Apothecary</h1>
<p class="font-body-md text-body-md text-on-surface-variant">Create an account to begin your holistic journey.</p>
</div>
<form class="space-y-6">
<div>
<label class="block font-label-md text-label-md text-secondary mb-2 uppercase" for="name">Full Name</label>
<div class="form-input-focus rounded-lg border border-transparent bg-[#E2D8C2] transition-colors duration-200">
<input class="w-full bg-transparent border-none focus:ring-0 px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/50" id="name" name="name" placeholder="Your Name" required="" type="text"/>
</div>
</div>
<div>
<label class="block font-label-md text-label-md text-secondary mb-2 uppercase" for="email">Email Address</label>
<div class="form-input-focus rounded-lg border border-transparent bg-[#E2D8C2] transition-colors duration-200">
<input class="w-full bg-transparent border-none focus:ring-0 px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/50" id="email" name="email" placeholder="your@email.com" required="" type="email"/>
</div>
</div>
<div>
<label class="block font-label-md text-label-md text-secondary mb-2 uppercase" for="password">Password</label>
<div class="form-input-focus rounded-lg border border-transparent bg-[#E2D8C2] transition-colors duration-200">
<input class="w-full bg-transparent border-none focus:ring-0 px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/50" id="password" name="password" placeholder="••••••••" required="" type="password"/>
</div>
</div>
<button class="w-full bg-primary text-on-primary font-label-md text-label-md py-4 rounded-lg shadow-ambient-sm hover:bg-primary-container transition-colors duration-300 active:scale-[0.98]" type="submit">
                        Create Account
                    </button>
</form>
<div class="mt-8">
<div class="relative">
<div class="absolute inset-0 flex items-center">
<div class="w-full border-t border-surface-variant"></div>
</div>
<div class="relative flex justify-center text-sm">
<span class="px-2 bg-surface-bright text-on-surface-variant font-caption text-caption uppercase">Or sign up with</span>
</div>
</div>
<div class="mt-6 grid grid-cols-2 gap-4">
<button class="flex items-center justify-center gap-2 px-4 py-3 border border-outline-variant rounded-lg hover:bg-surface-container-low transition-colors text-on-surface font-label-md text-label-md">
<svg class="w-5 h-5" fill="currentColor" viewbox="0 0 24 24">
<path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
<path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
<path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
<path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
</svg>
                            Google
                        </button>
<button class="flex items-center justify-center gap-2 px-4 py-3 border border-outline-variant rounded-lg hover:bg-surface-container-low transition-colors text-on-surface font-label-md text-label-md">
<svg class="w-5 h-5" fill="currentColor" viewbox="0 0 24 24">
<path d="M17.05 18.57c-.94.94-2.19 1.4-3.53 1.43-.02 0-.04 0-.06 0-1.28 0-2.47-.45-3.41-1.29-.63-.56-1.32-.86-2.09-.86-.77 0-1.46.3-2.1.87-.93.83-2.12 1.28-3.4 1.28h-.06c-1.34-.03-2.59-.49-3.53-1.43C.96 17.65 0 16 0 14c0-1.33.37-2.67 1.09-3.92C2.08 8.35 3.52 7.14 5.25 6.74c1.19-.28 2.45-.14 3.53.4.67.33 1.28.49 1.83.49.56 0 1.18-.17 1.87-.51 1.1-.55 2.38-.69 3.58-.41 1.63.38 3 1.5 3.93 3.19.16.29.07.65-.21.84-.71.49-1.24 1.15-1.5 1.91-.32.93-.24 1.95.21 2.82.41.79 1 1.43 1.74 1.86.29.17.41.53.27.84-.57 1.25-1.74 2.8-2.65 3.39H17.05zM12 5.56c-.31 0-.64.06-.97.16-.72.24-1.36.7-1.84 1.3-.06.07-.15.11-.24.11h-.03c-.2 0-.34-.18-.32-.38.08-.85.45-1.63 1.03-2.2.62-.6 1.43-1 2.29-1.12.87-.13 1.74.07 2.47.55.16.1.18.32.05.45-.48.49-1.15.79-1.87.89-.19.02-.38.03-.57.03z"></path>
</svg>
                            Apple
                        </button>
</div>
</div>
<div class="mt-8 text-center">
<p class="font-body-md text-body-md text-on-surface-variant">
                        Already have an account? 
                        <a class="font-label-md text-label-md text-secondary hover:text-primary underline transition-colors ml-1" href="/login">Sign in</a>
</p>
</div>
</div>
<!-- Image Section -->
<div class="hidden md:block w-1/2 relative bg-tertiary-container overflow-hidden">
<div class="absolute inset-0 bg-cover bg-center opacity-90 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700" data-alt="A macro photograph of dried botanical herbs and flowers resting on a raw linen cloth. Soft, diffused natural light creates a moody, premium apothecary atmosphere. Colors are muted greens, warm earthy browns, and soft oat, perfectly matching the Modern-Organic Minimalism aesthetic. The composition is asymmetrical, leaving elegant negative space." style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCz71zZTWLcoe81Ei_4HuP6eZCc8elViPjihNUL33dIAcP6-3OzN2oI89LIx4mmB7IopYiGzEKs15xwql2sPW7RYdtC-EOqDvJOEcJJsrgBO0n5Z7gudhNbXP2K-SwtCqBd312-1D7T2ql8MvgieS0weTqAiS78sU5LUVu93EWnTFZYSbK9pP1I5aUkcTphKF_hK0otUtYno0cpUyoAroHvywtvHuYO4nKLytXt3qEF921H7-4Jt5Yy54g6WgP-ISZuI5N6JMXgRZkg')"></div>
<div class="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
<div class="absolute bottom-0 left-0 p-xl w-full">
<div class="bg-surface/10 backdrop-blur-md border border-white/20 p-8 rounded-xl max-w-md">
<span class="material-symbols-outlined text-white mb-4" style="font-size: 32px; font-variation-settings: 'wght' 200;">eco</span>
<p class="font-headline-sm text-headline-sm text-white leading-relaxed">"In every walk with nature, one receives, far more than he seeks."</p>
</div>
</div>
</div>
</div>
</main>
<!-- Footer -->
<footer class="w-full mt-xl bg-surface-container-low dark:bg-surface-container-highest">
<div class="flex flex-col md:flex-row justify-between items-center px-gutter py-lg max-w-container-max mx-auto gap-md">
<div class="font-headline-sm text-headline-sm text-primary dark:text-primary-fixed-dim">
                Verdant Apothecary
            </div>
<nav class="flex flex-wrap justify-center gap-md font-body-md text-body-md font-label-md text-label-md">
<a class="text-secondary dark:text-secondary-fixed-dim hover:text-primary dark:hover:text-primary-fixed-dim underline transition-all hover:opacity-80" href="#">Sustainability</a>
<a class="text-secondary dark:text-secondary-fixed-dim hover:text-primary dark:hover:text-primary-fixed-dim underline transition-all hover:opacity-80" href="#">Wholesale</a>
<a class="text-secondary dark:text-secondary-fixed-dim hover:text-primary dark:hover:text-primary-fixed-dim underline transition-all hover:opacity-80" href="#">Privacy</a>
<a class="text-secondary dark:text-secondary-fixed-dim hover:text-primary dark:hover:text-primary-fixed-dim underline transition-all hover:opacity-80" href="#">Contact</a>
</nav>
<div class="font-body-md text-body-md text-secondary dark:text-secondary-fixed text-center md:text-right">
                © 2024 Verdant Apothecary. Grown with Intention.
            </div>
</div>
</footer>

`;

export default function Page() {
  const options = {
    replace: (domNode: any) => {
      if (domNode.type === 'tag' && domNode.name === 'a') {
        const { class: className, ...restProps } = domNode.attribs || {};
        let href = restProps.href || '#';
        
        // Basic routing logic based on text content
        if (href === '#' || !href) {
          const text = domNode.children?.map((c: any) => c.data).join('') || '';
          if (text.toLowerCase().includes('shop') || text.toLowerCase().includes('library') || text.toLowerCase().includes('all 50 plants')) {
            href = '/library';
          } else if (text.toLowerCase().includes('sign in') || text.toLowerCase() === 'sign in') {
            href = '/login';
          } else if (text.toLowerCase().includes('create an account')) {
            href = '/register';
          } else if (text.toLowerCase().includes('verdant apothecary') && className && className.includes('font-display-lg')) {
            href = '/';
          }
        }
        
        return (
          <Link href={href} className={className}>
            {domToReact(domNode.children, options)}
          </Link>
        );
      }

      if (domNode.type === 'tag' && domNode.name === 'button') {
        const { class: className, ...restProps } = domNode.attribs || {};
        const hasPersonIcon = domNode.children?.some(
          (c: any) => c.type === 'tag' && c.name === 'span' && c.children?.[0]?.data === 'person'
        );
        if (hasPersonIcon || restProps['aria-label'] === 'person') {
          return (
            <Link href="/login" className={className}>
              {domToReact(domNode.children, options)}
            </Link>
          );
        }
      }
      
      if (domNode.type === 'tag' && domNode.name === 'img') {
        const { class: className, ...restProps } = domNode.attribs || {};
        // Use standard img since Next.js Image requires width/height or fill which is hard to map dynamically
        return <img {...restProps} className={className} alt={restProps.alt || ''} />;
      }
    }
  };

  return <>{parse(htmlContent, options)}</>;
}
