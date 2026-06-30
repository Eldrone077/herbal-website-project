import parse, { domToReact } from 'html-react-parser';
import Link from 'next/link';
import Image from 'next/image';

const htmlContent = `

<!-- TopNavBar -->
<header class="sticky bg-surface dark:bg-surface font-headline-sm text-headline-sm. Links: font-label-md text-label-md uppercase docked full-width top-0 bg-surface/80 backdrop-blur-md flat no shadows z-50">
<div class="flex justify-between items-center w-full px-gutter py-md max-w-container-max mx-auto">
<!-- Logo -->
<a class="font-display-lg text-display-lg text-primary dark:text-primary-fixed tracking-tighter" href="#">
                Verdant Apothecary
            </a>
<!-- Navigation Links (Web) -->
<nav class="hidden md:flex gap-lg items-center">
<a class="font-label-md text-label-md text-primary dark:text-primary-fixed border-b border-primary pb-1 hover:text-primary transition-colors duration-300 opacity-70 transition-opacity" href="#">
                    Shop
                </a>
<a class="font-label-md text-label-md text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">
                    Benefits
                </a>
<a class="font-label-md text-label-md text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">
                    Our Story
                </a>
</nav>
<!-- Trailing Icons -->
<div class="flex gap-md items-center text-primary dark:text-primary-fixed">
<button aria-label="shopping_bag" class="hover:text-primary/70 transition-colors">
<span class="material-symbols-outlined" data-icon="shopping_bag">shopping_bag</span>
</button>
<button aria-label="person" class="hover:text-primary/70 transition-colors">
<span class="material-symbols-outlined" data-icon="person">person</span>
</button>
</div>
</div>
</header>
<main class="w-full">
<!-- Hero Section -->
<section class="relative w-full min-h-[819px] flex items-center justify-center overflow-hidden bg-surface-container-low pt-md pb-xl botanical-grain">
<div class="absolute inset-0 z-0">
<img class="w-full h-full object-cover opacity-80 mix-blend-multiply" data-alt="A macro shot of rustic, dried ashwagandha roots scattered aesthetically on a textured, light cream canvas fabric next to a delicate ceramic cup of golden herbal tea. Natural, soft window lighting creates deep, soothing shadows. The scene evokes a calm, grounded, organic modern apothecary vibe with muted earthy tones." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_2V23us0nb60R_g_anBNX048LNb-ESuB9xkNeE_Z-AUUu1pi-FxuR2kki2UNiFRWMWQR2ZC0u2tLno8SFaq9jWa7AhpnAVHuHsHhysnXA-eYwdaafFilLWTdw7B5v-9KGUuLsNa14tbUvHttShFqXL3vwGvsN2ctsmkidhZdiDCQw3OFGAqP3HqsWF9qaIugg-a_dcHdXroMUrKyD5TpFFnxgk5dqxkjlbLOLd8wRx_N-GgZbINhzaaZxd0iTF0dBdiMpTv7XdMAy"/>
</div>
<div class="relative z-10 w-full max-w-container-max mx-auto px-gutter flex flex-col md:flex-row items-center justify-between gap-xl">
<div class="md:w-1/2 glass-panel p-lg rounded-xl ambient-shadow-2">
<div class="inline-flex items-center gap-xs px-sm py-xs bg-[#c67664] rounded-full mb-md">
<span class="material-symbols-outlined text-[16px] text-primary" data-icon="energy_savings_leaf">energy_savings_leaf</span>
<span class="font-label-md text-label-md text-primary">Adaptogen</span>
</div>
<h1 class="font-display-lg text-display-lg text-primary mb-md md:hidden font-display-lg-mobile text-display-lg-mobile">
                        Ashwagandha: <br/>The Root of Resilience
                    </h1>
<h1 class="hidden md:block font-display-lg text-display-lg text-primary mb-md">
                        Ashwagandha: <br/><span class="italic text-secondary">The Root of Resilience</span>
</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant mb-lg">
                        An ancient staple of Ayurvedic medicine, Withania somnifera grounds the nervous system, empowering the body to naturally adapt to physical and emotional stress.
                    </p>
<button class="bg-primary text-on-primary font-label-md text-label-md px-lg py-md rounded-lg hover:bg-primary-container transition-colors ambient-shadow-1">
                        Add to Apothecary
                    </button>
</div>
</div>
</section>
<!-- Deep Dive Benefits (Bento Layout) -->
<section class="w-full max-w-container-max mx-auto px-gutter py-xl">
<div class="text-center mb-xl">
<h2 class="font-headline-md text-headline-md text-primary mb-sm">Clinical Synergy</h2>
<p class="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">
                    Revered for millennia, modern science continues to validate Ashwagandha's profound effects on the endocrine and nervous systems.
                </p>
</div>
<div class="grid grid-cols-1 md:grid-cols-12 gap-md auto-rows-[minmax(250px,auto)]">
<!-- Benefit 1: Cortisol -->
<div class="md:col-span-8 bg-surface-container rounded-xl p-lg ambient-shadow-1 flex flex-col justify-between relative overflow-hidden group">
<div class="absolute -right-10 -bottom-10 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
<span class="material-symbols-outlined text-[200px]" data-icon="vital_signs" data-weight="fill">vital_signs</span>
</div>
<div class="z-10">
<div class="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center mb-md">
<span class="material-symbols-outlined text-secondary" data-icon="balance">balance</span>
</div>
<h3 class="font-headline-sm text-headline-sm text-primary mb-sm">Stress &amp; Cortisol Mitigation</h3>
<p class="font-body-md text-body-md text-on-surface-variant">
                            Extensively studied for its anxiolytic properties. Regular supplementation has been shown to significantly reduce serum cortisol levels, dampening the body's 'fight or flight' response and promoting a grounded state of calm without sedation.
                        </p>
</div>
</div>
<!-- Image Tile -->
<div class="md:col-span-4 rounded-xl overflow-hidden ambient-shadow-1">
<img class="w-full h-full object-cover hover:scale-105 transition-transform duration-700" data-alt="Close up, high quality macro photography of fine ashwagandha root powder neatly piled on a dark, slate stone surface. A beautifully carved wooden spoon rests next to it. Soft, directional light highlights the fine texture of the powder. Modern apothecary aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaGJ2QzLq-ua1S39tl6zL7rkiC6EERfKbU2T_twIF9Vw2IayGKwuRB8YDRIyDhe64enzZL17ftlbem6WIr4BPMvXkl9R0U9C148q5MXYGyvpSVhYJlvyOSh-bUalc9919O4Q4oWutXQZ4WYJDH9xTRsFU_DM9UtUENGRw-QA4rhL2Q_58W7jbjgvM-lYSEhlnmFZEN7QA_T3VzO0Iw7GgBuuIrDV-f0veeSIMEmt2nfNrNHGoVE-wLjWrnFkFkIMXd-v6t14LuzElj"/>
</div>
<!-- Benefit 2: Male Vitality -->
<div class="md:col-span-6 bg-surface-container-high rounded-xl p-lg ambient-shadow-1 flex flex-col justify-center">
<div class="w-12 h-12 rounded-full bg-tertiary-fixed flex items-center justify-center mb-md">
<span class="material-symbols-outlined text-on-tertiary-fixed" data-icon="water_drop">water_drop</span>
</div>
<h3 class="font-headline-sm text-headline-sm text-primary mb-sm">Reproductive Vitality</h3>
<p class="font-body-md text-body-md text-on-surface-variant">
                        Research indicates significant improvements in seminal parameters, including sperm concentration, motility, and volume. It supports healthy testosterone levels by mitigating oxidative stress in the testes.
                    </p>
</div>
<!-- Benefit 3: Female Wellness -->
<div class="md:col-span-6 bg-surface-container rounded-xl p-lg ambient-shadow-1 flex flex-col justify-center">
<div class="w-12 h-12 rounded-full bg-error-container flex items-center justify-center mb-md">
<span class="material-symbols-outlined text-on-error-container" data-icon="favorite">favorite</span>
</div>
<h3 class="font-headline-sm text-headline-sm text-primary mb-sm">Female Arousal &amp; Function</h3>
<p class="font-body-md text-body-md text-on-surface-variant">
                        Clinical trials demonstrate enhancement in female sexual function metrics. By addressing chronic stress—a primary inhibitor of libido—Ashwagandha supports natural arousal, lubrication, and overall sexual satisfaction.
                    </p>
</div>
</div>
</section>
<!-- Preparation & Pairing Section -->
<section class="w-full bg-surface-container-low py-xl botanical-grain border-y border-outline-variant/30">
<div class="max-w-container-max mx-auto px-gutter grid grid-cols-1 md:grid-cols-2 gap-xl">
<!-- Preparation Guide -->
<div>
<h2 class="font-headline-md text-headline-md text-primary mb-lg">Apothecary Preparation</h2>
<div class="bg-surface rounded-xl p-md ambient-shadow-1 border border-outline-variant/20">
<div class="flex items-center gap-sm mb-md border-b border-surface-variant pb-sm">
<span class="material-symbols-outlined text-secondary" data-icon="science">science</span>
<h3 class="font-headline-sm text-headline-sm text-primary">The Decoction Method</h3>
</div>
<p class="font-body-md text-body-md text-on-surface-variant mb-md">
                            Hard roots require heat to extract their potent withanolides. A simple infusion is insufficient.
                        </p>
<ul class="space-y-sm">
<li class="flex gap-sm">
<span class="material-symbols-outlined text-secondary text-sm mt-1" data-icon="looks_one">looks_one</span>
<span class="font-body-md text-body-md text-on-surface">Add 1-2 teaspoons of dried root to 2 cups of water (or a mix of water and whole milk for traditional fat-soluble extraction).</span>
</li>
<li class="flex gap-sm">
<span class="material-symbols-outlined text-secondary text-sm mt-1" data-icon="looks_two">looks_two</span>
<span class="font-body-md text-body-md text-on-surface">Bring to a gentle boil, then reduce heat.</span>
</li>
<li class="flex gap-sm">
<span class="material-symbols-outlined text-secondary text-sm mt-1" data-icon="looks_3">looks_3</span>
<span class="font-body-md text-body-md text-on-surface">Simmer covered for <strong>15-20 minutes</strong> until the liquid is reduced by half.</span>
</li>
<li class="flex gap-sm">
<span class="material-symbols-outlined text-secondary text-sm mt-1" data-icon="looks_4">looks_4</span>
<span class="font-body-md text-body-md text-on-surface">Strain, sweeten slightly with honey if desired, and consume warm.</span>
</li>
</ul>
</div>
</div>
<!-- Pairs Well With -->
<div>
<h2 class="font-headline-md text-headline-md text-primary mb-lg">Synergistic Pairings</h2>
<div class="space-y-md">
<!-- Maca -->
<div class="flex items-center gap-md bg-surface p-sm rounded-lg ambient-shadow-1 hover:bg-surface-bright transition-colors cursor-pointer group">
<div class="w-20 h-20 rounded-md bg-surface-variant overflow-hidden shrink-0">
<img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="A clean, minimalist shot of golden maca root powder in a small glass dish on a light warm oat surface. Soft, elegant lighting. Botanical modern aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBRgOuhw4So2yq0G_R5emKF18thiW9kaTQJ6jaI90vMAUPHOuCaP3_9XhYyzsZWD2qrXk28OwjXUpSYq4-Cr7oXj8hxzwEXX8cvgjuOcrVHlPxVsYbtZfuYous8aqeB-skqIMYhZwqf5uOocPCmthgkHVKYHPRmYA4BhQsdfjjWAM1OZbDxSSj9mKMSo3ENeWpUmNcjqo7y8WguGdH8vxPKKsUYskAXBDUwotmvWken85oPhh0RrtwlLgEm-_MTQOB9RmHdnO4EBCJ"/>
</div>
<div>
<h4 class="font-headline-sm text-headline-sm text-primary">Maca Root</h4>
<p class="font-body-md text-body-md text-on-surface-variant text-sm">
                                    Combine for the 'Vitality Blend'. Enhances endurance and complements reproductive health benefits.
                                </p>
</div>
<div class="ml-auto pr-sm text-secondary">
<span class="material-symbols-outlined" data-icon="add">add</span>
</div>
</div>
<!-- Ginger -->
<div class="flex items-center gap-md bg-surface p-sm rounded-lg ambient-shadow-1 hover:bg-surface-bright transition-colors cursor-pointer group">
<div class="w-20 h-20 rounded-md bg-surface-variant overflow-hidden shrink-0">
<img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="Freshly sliced raw ginger root on a sleek marble surface with delicate green leaves in the background. Bright, crisp lighting highlighting the texture of the ginger." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3hFW2P1zW67dYEwf4ErmIR5K1ogMToN5CD42GEAlb_oungC1uZJf-TrU18_Oh7IBaZfxlesNmD1QITWHrzaqELpZNWK9IFVmz9dVIkbg7TEhavVhvcdJ6a2kGJApx2Q2K7DLWz2llfXEXX2T0mn6fz8solbnYQ7Fw5JJK9wDxtBwNrcsfjSgs3V1mKt165hM1XPtgirrjQB7RHUTtOeX1hPXHmsxGHpFlc_iLPDhf-jzwbpiwyOx96qqKdVh4bI3anlBo_8Cm_djk"/>
</div>
<div>
<h4 class="font-headline-sm text-headline-sm text-primary">Ginger</h4>
<p class="font-body-md text-body-md text-on-surface-variant text-sm">
                                    Acts as a bio-enhancer. Improves circulation and helps mask the inherently bitter, earthy taste of the root.
                                </p>
</div>
<div class="ml-auto pr-sm text-secondary">
<span class="material-symbols-outlined" data-icon="add">add</span>
</div>
</div>
</div>
</div>
</div>
</section>
</main>
<!-- Footer -->
<footer class="bg-primary dark:bg-primary-container font-body-md text-body-md. Labels: font-label-md text-label-md full-width bg-primary text-on-primary flat no shadows">
<div class="grid grid-cols-1 md:grid-cols-4 gap-lg px-gutter py-xl max-w-container-max mx-auto text-on-primary dark:text-on-primary-container">
<div class="col-span-1 md:col-span-2">
<div class="font-display-lg text-display-lg text-on-primary mb-md">
                    Verdant Apothecary
                </div>
<p class="font-body-md text-body-md text-on-primary/80 max-w-md">
                    © 2024 Verdant Apothecary. Formulated for Holistic Wellbeing.
                </p>
</div>
<div class="col-span-1">
<h4 class="font-label-md text-label-md uppercase tracking-wider mb-sm">Support</h4>
<ul class="space-y-xs">
<li><a class="font-body-md text-body-md text-on-primary/80 hover:text-on-primary transition-opacity underline opacity-80" href="#">Contact Us</a></li>
<li><a class="font-body-md text-body-md text-on-primary/80 hover:text-on-primary transition-opacity" href="#">Shipping</a></li>
<li><a class="font-body-md text-body-md text-on-primary/80 hover:text-on-primary transition-opacity" href="#">Wholesale</a></li>
</ul>
</div>
<div class="col-span-1">
<h4 class="font-label-md text-label-md uppercase tracking-wider mb-sm">Legal</h4>
<ul class="space-y-xs">
<li><a class="font-body-md text-body-md text-on-primary/80 hover:text-on-primary transition-opacity" href="#">Terms of Service</a></li>
<li><a class="font-body-md text-body-md text-on-primary/80 hover:text-on-primary transition-opacity" href="#">Privacy Policy</a></li>
</ul>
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
