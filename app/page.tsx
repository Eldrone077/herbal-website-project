import parse, { domToReact } from 'html-react-parser';
import Link from 'next/link';
import Image from 'next/image';

const htmlContent = `

<div class="texture-overlay"></div>
<!-- TopNavBar -->
<header class="bg-surface dark:bg-surface w-full z-40 sticky top-0 transition-all duration-300 shadow-sm">
<div class="flex justify-between items-center w-full px-gutter py-md max-w-container-max mx-auto bg-surface/80 backdrop-blur-md">
<!-- Brand Logo -->
<a class="font-display-lg text-display-lg md:text-display-lg text-primary dark:text-primary-fixed tracking-tighter hover:opacity-80 transition-opacity" href="#">
                Verdant Apothecary
            </a>
<!-- Navigation Links (Desktop) -->
<nav class="hidden md:flex items-center gap-lg">
<a class="font-label-md text-label-md uppercase text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors duration-300" href="/library">Shop</a>
<a class="font-label-md text-label-md uppercase text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors duration-300" href="/rituals">Rituals</a>
<a class="font-label-md text-label-md uppercase text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors duration-300" href="/benefits">Benefits</a>
<a class="font-label-md text-label-md uppercase text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors duration-300" href="/story">Our Story</a>
<a class="font-label-md text-label-md uppercase text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors duration-300" href="/about">About</a>
</nav>
<!-- Trailing Icon Actions -->
<div class="flex items-center gap-md">
<Link href="/cart" aria-label="shopping_bag" class="text-primary hover:opacity-70 transition-opacity group relative flex items-center">
<span class="material-symbols-outlined text-[24px]">shopping_bag</span>
<!-- Cart Badge Example -->
<span class="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-secondary text-[10px] text-white">0</span>
</Link>
<Link href="/login" aria-label="person" class="text-primary hover:opacity-70 transition-opacity flex items-center">
<span class="material-symbols-outlined text-[24px]">person</span>
</Link>
<!-- Mobile Menu Toggle -->
<button aria-label="menu" class="md:hidden text-primary hover:opacity-70 transition-opacity ml-sm">
<span class="material-symbols-outlined text-[28px]">menu</span>
</button>
</div>
</div>
</header>
<!-- Main Content -->
<main>
<!-- Hero Section -->
<section class="relative w-full min-h-[870px] flex items-center justify-center overflow-hidden py-xl px-gutter max-w-container-max mx-auto">
<div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center w-full">
<!-- Text Content -->
<div class="lg:col-span-6 flex flex-col z-10 order-2 lg:order-1 reveal-up">
<div class="inline-flex items-center gap-2 mb-6 w-fit bg-surface-container-low px-4 py-2 rounded-full border border-surface-variant">
<span class="material-symbols-outlined text-secondary text-[18px]">spa</span>
<span class="font-label-md text-label-md text-secondary tracking-widest uppercase">Premium Herbal Blends</span>
</div>
<h1 class="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6 leading-tight">
                        Nature's Remedy for <br/><span class="italic text-secondary">Modern Vitality</span>
</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-md">
                        Rooted in traditional herbalism, our meticulously crafted botanical formulations are designed to restore holistic health, balance stress, and awaken natural vitality from within.
                    </p>
<div class="flex flex-col sm:flex-row gap-4">
<a class="inline-flex justify-center items-center px-8 py-4 bg-primary text-on-primary rounded-lg font-label-md text-label-md uppercase tracking-wider hover:bg-primary-container transition-all depth-2" href="#shop">
                            Explore Collection
                        </a>
<a class="inline-flex justify-center items-center px-8 py-4 bg-transparent text-primary rounded-lg border border-secondary font-label-md text-label-md uppercase tracking-wider hover:bg-surface-container-low transition-all" href="#benefits">
                            Discover Benefits
                        </a>
</div>
<div class="mt-12 flex items-center gap-4 border-t border-surface-variant pt-6">
<div class="flex -space-x-3">
<img class="w-10 h-10 rounded-full border-2 border-surface object-cover" data-alt="A macro photograph showing a small pile of dried chamomile flowers. The lighting is bright and airy, with a soft depth of field emphasizing the delicate yellow centers and white petals of the herbs against a clean, warm oat-colored background." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCO9VSJS8GNiTopOpXbJ1sQ6pcxAwfqSjhuGYwUsfsZHRHIzwubYLnFCduVg4CS9nUo-gWMIGjFDGlMVd9AZWZhPzSwXxEH_laaIaqGaXQ1Aw8z8ICvxe2OogdKSAccglgQon-zDe-wEvy_WgdukBkZUjyLOMuUl3k5N8K9OMIgIC6AzW6wxNk0lahfIO2VZA4NnEvDC-wijORMbGr0xvYbPentM05u5Ua6AF91brh_3PTX3ru58NTjS4i1x3EtwhoSArE2XK53bN7T"/>
<img class="w-10 h-10 rounded-full border-2 border-surface object-cover" data-alt="A close-up shot of chopped dried ashwagandha root pieces. The lighting highlights the earthy, light brown tones and fibrous texture of the root, arranged neatly on a smooth, minimalist surface that matches the overarching modern-organic UI aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuZ4ZtcvMFREByADBN9o5n2Uq2SqnaefPhXPoto-ZPqrAQjEj7I8zPHI_8638of0Ap-HqsDVM7ZmSGxAWSv364QBCDRiJu-GEwQHHnZQ7dKUrXZ9mjSFp35_GivkcL5uGUKD6WI12UnJQ9pFWbpiHdn7AWPWLEtysM2j6OJv-1SSl--DR8n83Y_3bIcEJL9WM1Hlkek7e-oxM1mcuYhDEd0d_cjUw7O0HwqSAhHiGH89_xE8QUlal8r6l4JhSCBNLqbBOvLExzRM0D"/>
<img class="w-10 h-10 rounded-full border-2 border-surface object-cover" data-alt="A detailed image of deep red dried hibiscus petals. The rich color pops against a soft, creamy neutral background. The lighting is diffused, casting extremely soft shadows that fit the high-key, modern apothecary style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0syNEUFSZcfTQbDmrWVLC1reONOb_A7twsvt5LQinqt8MGCQtbihylBGCB0CdAg5TBi6MW5mUOsyiKTQXFTJUXiOljqboTrPFatYtuRM08as56TZxeXT1qJWIbG5IiNiZ3OHh1mi2CMktGv4SqiY7e0FjddUzVkPbIjSLl9nr0CqYpQB9spEbISWpVXwfIxyTwzihu0IqjMGOiP6bH4FL7D07m-afKqxy5TsRYsUzg2FR_hZiRF_AiIo5rjSmJauNByz8c2Rz8ml9"/>
</div>
<p class="font-caption text-caption text-on-surface-variant">
                            Ethically sourced. <br/> Clinically formulated.
                        </p>
</div>
</div>
<!-- Hero Image Asymmetric Layout -->
<div class="lg:col-span-6 relative z-0 order-1 lg:order-2 mb-10 lg:mb-0 reveal-up" style="transition-delay: 0.2s;">
<div class="relative w-full aspect-[4/5] rounded-[32px] overflow-hidden depth-2">
<img class="w-full h-full object-cover transform hover:scale-105 transition-transform duration-[2s] ease-out" data-alt="A serene, high-quality photograph of a person carefully pouring a vibrant, golden herbal tea from a sleek glass teapot into a modern ceramic cup. Fresh herbs and dried botanicals are subtly arranged around the base on a beautifully textured linen surface. The lighting is natural and soft, casting gentle ambient shadows, embodying a calming, luxurious holistic wellness aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdhndt0P1PEV-Xuaox2G_Xe-Z5_PaIREen-qHu6cfpqIRG1RrYXEKrLwiq-RpZ6l4_MxhyVRb6B56UHarVjW7JEa0KRU6klLQtpX_40wbaj6mNR0xICF5KgOSPith2ZNcFV3Gav3OrgQqDvZhKhP7HUTuTe6LYavhV7ztglAVDbtUQiQcxNopM3HV9pp3VStmYGREFesayuVh1M__fOmnWJ8YJuYFugPyH4Ms-okCb9NtPWdf2LcdSZO2GVSrGcHKJM1fIKtoArQtl"/>
<!-- Floating Glassmorphism Element -->
<div class="absolute bottom-8 left-8 right-8 bg-surface/60 backdrop-blur-xl border border-white/20 p-6 rounded-2xl flex items-center justify-between">
<div>
<h3 class="font-headline-sm text-headline-sm text-primary mb-1">Vitality Elixir</h3>
<p class="font-caption text-caption text-on-surface-variant uppercase tracking-wider">Our Signature Blend</p>
</div>
<button class="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary hover:bg-secondary-container transition-colors shadow-sm">
<span class="material-symbols-outlined">arrow_forward</span>
</button>
</div>
</div>
<!-- Decorative botanical illustration breaking grid -->
<div class="absolute -right-12 -top-12 w-48 h-48 opacity-20 pointer-events-none rotate-12">
<img class="w-full h-full object-contain" data-alt="A delicate, minimalist line-art illustration of a botanical herb sprig, likely chamomile or ashwagandha leaves. The illustration is clean and subtle, using a muted sage green color designed to blend softly as a background graphic element." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2Hol20135g-fGzqtShSs3DFCmHbbqCph-1cFKoeLAHBjGg6OyOaO27sbZKevybn2cFAtyyyhvgw9tSlUKiuRLzsB5wUYFDdYFxrcYOayIBy24kqoqwc1t2EPiqNbADJaVPaAh7HfpeGx_L5PPbl0Syi318pJ6w_CEkPx8V4PXpEaaPQ3dIoiFx20vy8ZnJYsfc3EpaU10qNYA0o69_DP5G2_548Sif0feCsI-PP-HFqCKGXgAwrxnpoXLeCizW_5y0rSBaNwL3w8_"/>
</div>
</div>
</div>
</section>
<!-- Curated For Your Needs Section (Bento Grid) -->
<section class="py-xl px-gutter max-w-container-max mx-auto my-xl" id="benefits">
<div class="text-center mb-16 reveal-up">
<span class="font-label-md text-label-md text-secondary tracking-widest uppercase mb-4 block">Targeted Wellness</span>
<h2 class="font-headline-md text-headline-md text-primary">Curated for Your Needs</h2>
<p class="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto mt-4">Discover potent botanical solutions tailored to support specific systems of the body, crafted to restore harmony and elevate daily function.</p>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[280px]">
<!-- Vitality & Libido (Large Span) -->
<div class="group relative overflow-hidden rounded-2xl bg-secondary-fixed lg:col-span-2 depth-1 hover:depth-2 transition-shadow duration-300 reveal-up">
<img class="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-multiply group-hover:scale-105 transition-transform duration-700" data-alt="A beautifully styled overhead shot of vibrant maca root powder and whole dried ginseng root resting on an earthy terracotta plate. The setting includes subtle shadows and a clean, warm oat-colored background, capturing a premium, energetic vitality aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuComSdC1YQW4m6UwBMeAceO4qlqrgPVBSB3LRF5FArYF7xtbGLBvmXJj3dxXKTjsr1OMGH8y6TckLstGolNgYnW4GxWPDonzpsK-vnONiocWcsYJDCifm4DswRwfQtU-G7fQ9qakoMyDkpy3zJxadrzWJ0LozhI33g18-sliscduehqc0F1leg545fTbDryCIfp6eIu0qwWyn9NCqGt3TsNEdcdb66iSqkbX5RI7x-uOU9qMc77Neho6PjcpmwJkkyqTEy4BO1pK2ny"/>
<div class="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent"></div>
<div class="absolute inset-0 p-8 flex flex-col justify-end">
<div class="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white mb-4 border border-white/30">
<span class="material-symbols-outlined">bolt</span>
</div>
<h3 class="font-headline-md text-headline-md text-white mb-2">Vitality &amp; Libido</h3>
<p class="font-body-md text-body-md text-white/80 max-w-md mb-6">Awaken natural energy reserves and support sexual wellness with potent adaptogens like Maca and Panax Ginseng.</p>
<a class="inline-flex items-center gap-2 font-label-md text-label-md text-white uppercase tracking-wider group-hover:gap-4 transition-all w-fit pb-1 border-b border-white/30 hover:border-white" href="/vitality">
                            Explore Category <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
</a>
</div>
</div>
<!-- Stress Relief -->
<div class="group relative overflow-hidden rounded-2xl bg-surface-container-highest depth-1 hover:depth-2 transition-shadow duration-300 reveal-up" style="transition-delay: 0.1s;">
<div class="absolute top-0 right-0 p-6 opacity-10">
<span class="material-symbols-outlined text-[120px] text-primary">spa</span>
</div>
<div class="absolute inset-0 p-8 flex flex-col h-full bg-surface-container-low/50 backdrop-blur-sm">
<div class="w-12 h-12 rounded-full bg-surface-variant flex items-center justify-center text-primary mb-auto">
<span class="material-symbols-outlined">self_improvement</span>
</div>
<div>
<h3 class="font-headline-sm text-headline-sm text-primary mb-2 mt-8">Stress Relief</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-6">Calm the nervous system with soothing Ashwagandha and Chamomile blends.</p>
<a class="inline-flex items-center gap-2 font-label-md text-label-md text-secondary uppercase tracking-wider group-hover:gap-4 transition-all" href="/stress-relief">
                                Explore <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
</a>
</div>
</div>
</div>
<!-- Circulatory Health -->
<div class="group relative overflow-hidden rounded-2xl bg-tertiary-fixed-dim depth-1 hover:depth-2 transition-shadow duration-300 reveal-up" style="transition-delay: 0.2s;">
<div class="absolute inset-0 p-8 flex flex-col h-full">
<div class="w-12 h-12 rounded-full bg-white flex items-center justify-center text-tertiary-container mb-auto shadow-sm">
<span class="material-symbols-outlined">restaurant</span>
</div>
<div>
<h3 class="font-headline-sm text-headline-sm text-primary mb-2 mt-8">Digestion &amp; Gut Health</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-6">Support your microbiome and optimize nutrient absorption with our gentle, soothing botanicals.</p>
<a class="inline-flex items-center gap-2 font-label-md text-label-md text-secondary uppercase tracking-wider group-hover:gap-4 transition-all" href="/digestion">
                                Explore <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
</a>
</div>
</div>
</div>
<!-- Systemic Balance (Large Span) -->
<div class="group relative overflow-hidden rounded-2xl bg-surface-bright border border-surface-variant lg:col-span-2 depth-1 hover:depth-2 transition-shadow duration-300 reveal-up" style="transition-delay: 0.3s;">
<div class="absolute inset-0 p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 z-10">
<div class="max-w-md">
<div class="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-primary mb-4">
<span class="material-symbols-outlined">eco</span>
</div>
<h3 class="font-headline-md text-headline-md text-primary mb-2">Hormonal Balance</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-6">Targeted tonics designed to align your endocrine system and ease natural transitions for comprehensive well-being.</p>
<a class="inline-flex items-center gap-2 font-label-md text-label-md text-primary uppercase tracking-wider group-hover:gap-4 transition-all pb-1 border-b border-primary/30 hover:border-primary" href="/hormonal-balance">
                                Explore Category <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
</a>
</div>
<div class="w-full md:w-1/2 h-full min-h-[160px] rounded-xl overflow-hidden relative">
<img class="absolute inset-0 w-full h-full object-cover" data-alt="A macro, beautifully lit shot of an array of holistic herbal ingredients—dried berries, delicate leaves, and crushed roots—arranged symmetrically on a soft, parchment-textured surface to convey a sense of perfect systemic balance." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzcJNAv8pC9Ee5P6LuM1AFUut3vXi8tnOf7QE_VKrmS_fKFBIVwpV3xn34OcfJYCWDwb-J_n_KdaptxrDlAhjp235Sx10tZ80Wrt7ty24LVNoddGVEksfH2dwGgHnc_Zn_-odPAbBRkOOS3vSfHYJnc3U4qMnQJRB4kCg3cDr86SpAefsY2aZeJkCEMpZ9Gl3WZIar1fgP2eUZZMTngubjgK63qnrvU8ycHnZL64Qbmol--PST3VYT4ZjDONc3N3JNzxwdD1H7YFgP"/>
</div>
</div>
</div>
</div>
</section>
<!-- Featured Products Section -->
<section class="py-xl bg-surface-container-low botanical-overlap" id="shop">
<div class="max-w-container-max mx-auto px-gutter pt-24 pb-12">
<div class="flex flex-col md:flex-row justify-between items-end mb-12 reveal-up">
<div>
<span class="font-label-md text-label-md text-secondary tracking-widest uppercase mb-4 block">Apothecary Staples</span>
<h2 class="font-headline-md text-headline-md text-primary">Featured Botanicals</h2>
</div>
<a class="mt-6 md:mt-0 inline-flex items-center gap-2 font-label-md text-label-md text-primary uppercase tracking-wider border-b border-primary pb-1 hover:opacity-70 transition-opacity" href="#">
                        View Complete Directory <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
</a>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
<!-- Product Card 1: Maca Root -->
<div class="group flex flex-col reveal-up">
<div class="relative w-full aspect-square rounded-[24px] bg-surface-bright overflow-hidden mb-6 depth-1 group-hover:depth-2 transition-all duration-500">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" data-alt="A clean, minimalist product shot of organic Maca Root powder presented in a sleek, dark green amber apothecary jar. The jar sits on a soft beige pedestal against a warm oat-colored backdrop. Soft, diffused lighting emphasizes the premium quality." src="https://lh3.googleusercontent.com/aida-public/AB6AXuANReW1egMeNV0QqUBMDrDO_AT1LpfU0pErFn2u4-83jxI_-cORXBBZQj1roML5VHuu7fNpd7nbV6WbX5Vttu49rLZcGG0BDOZ_WIUhucoXEqA0lsBCgzvL0f4UUh3srpNBGpdRCSCLqB5ODyg4c4nsMODOVFtWmkM2_Aqbxom2KkSMyaa7FkPQInrmxTYsBpi9rA0fucyyahWLkfrk9b3I-h2G_q3a5pRKQQhqAGPZrL5fp5mpQfTME5ml7T2Odi3pd-DK4dxluyzn"/>
<!-- Tag -->
<div class="absolute top-4 left-4 bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full font-caption text-caption uppercase tracking-wider">
                                 Libido &amp; Energy
                             </div>
<!-- Quick Add -->
<button class="absolute bottom-4 right-4 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-primary-container shadow-lg">
<span class="material-symbols-outlined">add_shopping_cart</span>
</button>
</div>
<div>
<div class="flex justify-between items-start mb-2">
<h4 class="font-headline-sm text-headline-sm text-primary">Maca Root Extract</h4>
<span class="font-label-md text-label-md text-primary">$34.00</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">Adaptogenic Peruvian root known to naturally support hormonal balance and sexual vitality.</p>
</div>
</div>
<!-- Product Card 2: Ashwagandha -->
<div class="group flex flex-col reveal-up" style="transition-delay: 0.1s;">
<div class="relative w-full aspect-square rounded-[24px] bg-surface-bright overflow-hidden mb-6 depth-1 group-hover:depth-2 transition-all duration-500">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" data-alt="A sophisticated product shot of Ashwagandha root tincture in a dark amber dropper bottle. The bottle is placed on a minimalist, soft green surface with a subtle shadow, capturing a clinical yet organic apothecary aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMfAMMsH3R4hgud0MB4dcI7W4_l8a7QvKp-yCx0DEw8mqsxdo60_8OYo0Rz0qtYtERwSkMtH7x3gjVzs56ThHbas0nNiS0uWwMenxWPtuiZ5LwoNALnq2AvUZlxwIDeM_6R7zUuJ4XsfClCinh3e50ZObkJ8L3xUeNO6DsdTowz5HxDlTnxmIbZYSYU0e_hXlapIJr9V_q4LKot5oTFDiKhHEC6gKlnNX-s7Za37K5sPk6JYncTZ5o5ebrWL6q7fCSS1x5raMrfc8r"/>
<div class="absolute top-4 left-4 bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-full font-caption text-caption uppercase tracking-wider">
                                 Stress Relief
                             </div>
<button class="absolute bottom-4 right-4 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-primary-container shadow-lg">
<span class="material-symbols-outlined">add_shopping_cart</span>
</button>
</div>
<div>
<div class="flex justify-between items-start mb-2">
<h4 class="font-headline-sm text-headline-sm text-primary">Ashwagandha KSM-66</h4>
<span class="font-label-md text-label-md text-primary">$42.00</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">Clinical strength adaptogen to lower cortisol, reduce stress, and promote calm clarity.</p>
</div>
</div>
<!-- Product Card 3: Chamomile -->
<div class="group flex flex-col reveal-up" style="transition-delay: 0.2s;">
<div class="relative w-full aspect-square rounded-[24px] bg-surface-bright overflow-hidden mb-6 depth-1 group-hover:depth-2 transition-all duration-500">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" data-alt="A premium loose-leaf whole flower Chamomile blend displayed inside a clear, thick-walled glass apothecary jar with a cork stopper. The bright yellow flowers pop against a soft, creamy neutral background with gentle natural lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfODNj7H4Xi5-ymdeMrCVubY6oaQb16GafqW0uhaobHwuQDX2RfG0oExO3Om650fuwl4Z2N0X7rGZM6Qm4fDiGcWctJQ1LntLKEkawSgJMY4HuMwWorM8IsW4C3hJ9vIMesB8_fL5zN_8qh42gu4x9kawPPVV_Qp5KNWYCzEt-2SGKDhGgLW16nXbo7NvbbHqj_jKZ-oNS-SARG2YVoRz7rq9lvha1WhSPlypqcPYYDhxKeWbyIdEBT9uup_Wp2-Rje8n77bgN5rRZ"/>
<div class="absolute top-4 left-4 bg-surface-variant text-on-surface-variant px-3 py-1 rounded-full font-caption text-caption uppercase tracking-wider">
                                 Sleep &amp; Calm
                             </div>
<button class="absolute bottom-4 right-4 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-primary-container shadow-lg">
<span class="material-symbols-outlined">add_shopping_cart</span>
</button>
</div>
<div>
<div class="flex justify-between items-start mb-2">
<h4 class="font-headline-sm text-headline-sm text-primary">Whole Flower Chamomile</h4>
<span class="font-label-md text-label-md text-primary">$28.00</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">Organic Egyptian chamomile blossoms to soothe the nervous system and prepare the body for restorative rest.</p>
</div>
</div>
<!-- Product Card 4: Panax Ginseng -->
<div class="group flex flex-col reveal-up" style="transition-delay: 0.3s;">
<div class="relative w-full aspect-square rounded-[24px] bg-surface-bright overflow-hidden mb-6 depth-1 group-hover:depth-2 transition-all duration-500">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" data-alt="A striking image of Panax Ginseng capsules arranged neatly beside a whole dried ginseng root on a dark, earthy forest green slate surface. The mood is rich and sophisticated, highlighting the clinical precision of the modern apothecary brand." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxCHFVCwr7fDFpeKpKR8HLWWagziPgpH0bS39HxeMInT7_dUOYLX6Jr3EcuabQIo_Q8p36S5Q1cbXZwsvUfx5I9OSBYY4cpq2r_8NHNHar0VQ_EDaRnB9Q6Yht66luHHklYXCehrH9iGrtHr860y9Y9tgM7gfJeFOaWiEwCYiytowbEMpXS_yqv5iQceoCBkwJZduCrjFTF6bBXkHsTJj72i4_GiHz2NFvlwu7QRvUSgdTK_Jgr4Hv7bpyjtpO2_2hgIWPcsSmdjbn"/>
<div class="absolute top-4 left-4 bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full font-caption text-caption uppercase tracking-wider">
                                 Circulation &amp; Vigor
                             </div>
<button class="absolute bottom-4 right-4 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-primary-container shadow-lg">
<span class="material-symbols-outlined">add_shopping_cart</span>
</button>
</div>
<div>
<div class="flex justify-between items-start mb-2">
<h4 class="font-headline-sm text-headline-sm text-primary">Panax Ginseng Extract</h4>
<span class="font-label-md text-label-md text-primary">$48.00</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">A potent ancient remedy known to enhance blood flow, stimulate cognitive function, and restore physical endurance.</p>
</div>
</div>
</div>
</div>
</section>
<!-- Newsletter / Commitment Banner -->
<section class="py-xl px-gutter max-w-container-max mx-auto mb-xl reveal-up">
<div class="bg-primary rounded-[32px] overflow-hidden relative depth-2">
<!-- Background Pattern/Image -->
<img class="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay" data-alt="An abstract, macro background texture of layered green botanical leaves, extremely out of focus to create a soft, soothing, deep forest green bokeh effect. It serves as a subtle, premium backdrop for a newsletter signup section." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXgVllPcwh_Y7n3YCWQ0H-lH_5kL3g7km4MQihBR0tDoC1Mg99guQ5SU0uzpT_A76gaKOeAKAIR0Viry1hmuyHqdSvw_i4q4EMiLV7Bui18zHZq8YfPSvowy3tbT_k2NUZwDuVUIQHOF6ccn9UiC7uRl4nmdLCyGsXGsK90RV_8D91D3STmpiv88gfAY95tOZGRvGGyGlNFvo0Alka0keH2LU_UhfV1caYxzFhJTYZkLLIJWhGjBJDsO_NBPmnIUkF-F_4Uxcd_QPf"/>
<div class="relative z-10 px-6 py-20 md:py-24 max-w-3xl mx-auto text-center">
<span class="material-symbols-outlined text-[48px] text-on-primary mb-6">eco</span>
<h2 class="font-display-lg text-display-lg-mobile md:text-display-lg text-on-primary mb-6">Join the Apothecary</h2>
<p class="font-body-lg text-body-lg text-on-primary/80 mb-10">Subscribe to receive insights on herbal wellness, early access to new formulations, and 15% off your first botanical remedy.</p>
<form class="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
<input class="flex-grow bg-[#E2D8C2] border-0 rounded-lg px-6 py-4 font-body-md text-primary placeholder:text-primary/60 focus:ring-2 focus:ring-primary-fixed focus:outline-none transition-all" placeholder="Enter your email address" type="email"/>
<button class="bg-primary-fixed text-primary rounded-lg px-8 py-4 font-label-md text-label-md uppercase tracking-wider hover:bg-white transition-colors whitespace-nowrap" type="submit">
                            Subscribe
                        </button>
</form>
</div>
</div>
</section>
</main>
<!-- Footer -->
<footer class="bg-primary dark:bg-primary-container text-on-primary dark:text-on-primary-container w-full">
<div class="grid grid-cols-1 md:grid-cols-4 gap-lg px-gutter py-xl max-w-container-max mx-auto">
<!-- Brand Column -->
<div class="md:col-span-1 flex flex-col">
<a class="font-display-lg text-display-lg text-on-primary mb-6 tracking-tighter" href="#">
                    Verdant Apothecary
                </a>
<p class="font-body-md text-body-md text-on-primary/80 mb-8 max-w-sm">
                    Formulated for Holistic Wellbeing. Elevating modern health through the ancient wisdom of herbalism.
                </p>
<div class="flex gap-4">
<!-- Social Icons (using material symbols as placeholders for visual consistency) -->
<a class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" href="#">
<span class="material-symbols-outlined text-[20px]">photo_camera</span>
</a>
<a class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" href="#">
<span class="material-symbols-outlined text-[20px]">play_arrow</span>
</a>
</div>
</div>
<!-- Links Column 1 -->
<div class="flex flex-col gap-4 mt-2">
<h4 class="font-label-md text-label-md uppercase tracking-widest text-on-primary/50 mb-2">Shop</h4>
<a class="font-body-md text-body-md text-on-primary/80 hover:text-on-primary transition-opacity" href="/library">All Botanicals</a>
<a class="font-body-md text-body-md text-on-primary/80 hover:text-on-primary transition-opacity" href="/vitality">Vitality &amp; Libido</a>
<a class="font-body-md text-body-md text-on-primary/80 hover:text-on-primary transition-opacity" href="/sleep">Sleep &amp; Calm</a>
<a class="font-body-md text-body-md text-on-primary/80 hover:text-on-primary transition-opacity" href="/hormonal-balance">Hormonal Balance</a>
</div>
<!-- Links Column 2 -->
<div class="flex flex-col gap-4 mt-2">
<h4 class="font-label-md text-label-md uppercase tracking-widest text-on-primary/50 mb-2">Support</h4>
<a class="font-body-md text-body-md text-on-primary/80 hover:text-on-primary transition-opacity" href="#">Contact Us</a>
<a class="font-body-md text-body-md text-on-primary/80 hover:text-on-primary transition-opacity" href="#">Shipping</a>
<a class="font-body-md text-body-md text-on-primary/80 hover:text-on-primary transition-opacity" href="#">Wholesale</a>
<a class="font-body-md text-body-md text-on-primary/80 hover:text-on-primary transition-opacity" href="#">FAQ</a>
</div>
<!-- Links Column 3 -->
<div class="flex flex-col gap-4 mt-2">
<h4 class="font-label-md text-label-md uppercase tracking-widest text-on-primary/50 mb-2">Legal</h4>
<a class="font-body-md text-body-md text-on-primary/80 hover:text-on-primary transition-opacity" href="#">Terms of Service</a>
<a class="font-body-md text-body-md text-on-primary/80 hover:text-on-primary transition-opacity" href="#">Privacy Policy</a>
<a class="font-body-md text-body-md text-on-primary/80 hover:text-on-primary transition-opacity" href="#">Refund Policy</a>
</div>
<!-- Bottom Copyright -->
<div class="md:col-span-4 mt-12 pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center gap-4">
<p class="font-caption text-caption text-on-primary/60">
                    © 2024 Verdant Apothecary. Formulated for Holistic Wellbeing.
                </p>
<p class="font-caption text-caption text-on-primary/40 italic max-w-2xl text-left md:text-right">
                    *These statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure, or prevent any disease.
                </p>
</div>
</div>
</footer>
<!-- Simple Scroll Reveal Script -->


`;

export default function Page() {
  const options = {
    replace: (domNode: any) => {
      if (domNode.type === 'tag' && domNode.name === 'a') {
        const { class: className, ...restProps } = domNode.attribs || {};
        let href = restProps.href || '#';
        
        // Basic routing logic based on text content only if href is '#' or missing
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
