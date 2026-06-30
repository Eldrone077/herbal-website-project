import parse, { domToReact } from 'html-react-parser';
import Link from 'next/link';
import Image from 'next/image';

const htmlContent = `

<!-- TopNavBar -->
<header class="bg-surface dark:bg-surface w-full top-0 z-50 sticky bg-surface/80 backdrop-blur-md">
<div class="flex justify-between items-center w-full px-gutter py-md max-w-container-max mx-auto">
<!-- Brand -->
<div class="font-display-lg text-display-lg text-primary dark:text-primary-fixed tracking-tighter hidden md:block">
                Verdant Apothecary
            </div>
<div class="font-display-lg-mobile text-display-lg-mobile text-primary dark:text-primary-fixed tracking-tighter md:hidden">
                Verdant Apothecary
            </div>
<!-- Navigation Links -->
<nav class="hidden md:flex items-center gap-lg">
<a class="text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors duration-300 font-label-md text-label-md uppercase" href="#">Shop</a>
<a class="text-primary dark:text-primary-fixed border-b border-primary pb-1 hover:text-primary transition-colors duration-300 font-label-md text-label-md uppercase opacity-70 transition-opacity" href="#">Benefits</a>
<a class="text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors duration-300 font-label-md text-label-md uppercase" href="#">Our Story</a>
</nav>
<!-- Actions -->
<div class="flex items-center gap-md">
<button class="text-primary dark:text-primary-fixed hover:text-primary transition-colors duration-300">
<span class="material-symbols-outlined">shopping_bag</span>
</button>
<button class="text-primary dark:text-primary-fixed hover:text-primary transition-colors duration-300">
<span class="material-symbols-outlined">person</span>
</button>
</div>
</div>
</header>
<main class="flex-grow flex flex-col md:flex-row max-w-container-max mx-auto w-full px-gutter md:px-xl py-xl gap-xl">
<!-- SideNavBar -->
<aside class="hidden md:block w-64 flex-shrink-0">
<div class="bg-surface-container-low dark:bg-surface-container-low h-full w-64 rounded-r-xl shadow-sm flex flex-col gap-base p-md sticky top-32">
<div class="mb-md">
<h2 class="font-headline-sm text-headline-sm text-secondary dark:text-secondary-fixed">Health Benefits</h2>
<p class="font-body-md text-body-md text-on-surface-variant mt-sm">Filter by wellness goal</p>
</div>
<nav class="flex flex-col gap-sm">
<!-- Active Item: Assuming user might be browsing Vitality as a default or general category -->
<a class="bg-secondary-container text-on-secondary-container rounded-lg font-bold flex items-center gap-sm p-sm hover:bg-secondary-container/50 transition-all translate-x-1 transition-transform" href="#">
<span class="material-symbols-outlined">bolt</span>
<span class="font-label-md text-label-md">Vitality</span>
</a>
<a class="text-on-surface-variant hover:bg-surface-variant/50 rounded-lg flex items-center gap-sm p-sm hover:bg-secondary-container/50 transition-all" href="#">
<span class="material-symbols-outlined">spa</span>
<span class="font-label-md text-label-md">Stress Relief</span>
</a>
<a class="text-on-surface-variant hover:bg-surface-variant/50 rounded-lg flex items-center gap-sm p-sm hover:bg-secondary-container/50 transition-all" href="#">
<span class="material-symbols-outlined">favorite</span>
<span class="font-label-md text-label-md">Hormonal Balance</span>
</a>
<a class="text-on-surface-variant hover:bg-surface-variant/50 rounded-lg flex items-center gap-sm p-sm hover:bg-secondary-container/50 transition-all" href="#">
<span class="material-symbols-outlined">eco</span>
<span class="font-label-md text-label-md">Digestion</span>
</a>
<a class="text-on-surface-variant hover:bg-surface-variant/50 rounded-lg flex items-center gap-sm p-sm hover:bg-secondary-container/50 transition-all" href="#">
<span class="material-symbols-outlined">bedtime</span>
<span class="font-label-md text-label-md">Sleep</span>
</a>
</nav>
</div>
</aside>
<!-- Main Content -->
<div class="flex-grow flex flex-col gap-lg">
<!-- Header section -->
<section class="max-w-3xl">
<h1 class="font-display-lg text-display-lg text-primary tracking-tighter mb-md hidden md:block">The Herbal Library</h1>
<h1 class="font-display-lg-mobile text-display-lg-mobile text-primary tracking-tighter mb-md md:hidden">The Herbal Library</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    Explore our curated collection of botanical allies. Each plant has been meticulously sourced and categorized by its primary energetic and physical benefits to support your holistic journey toward balance and vitality.
                </p>
</section>
<!-- Bento Grid Layout for Cards -->
<section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
<!-- Card 1: Ashwagandha -->
<article class="bg-surface-container-low rounded-xl overflow-hidden shadow-[0_8px_24px_rgba(6,27,14,0.05)] hover:shadow-[0_16px_40px_rgba(6,27,14,0.08)] transition-shadow duration-300 flex flex-col">
<div class="h-48 w-full bg-tertiary-fixed-dim relative">
<img class="object-cover w-full h-full mix-blend-multiply opacity-80 p-md" data-alt="A delicate, macro studio photograph of an Ashwagandha root and leaves on a soft linen texture. The lighting is bright, soft, and natural, highlighting the organic textures of the plant against a clean, modern off-white background. The aesthetic is clinical yet grounded, fitting a premium holistic wellness brand." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjn8asx__p3Wrr_rRSCpZ5zQFca9EuyBSyOjewudhPTxZw66bdhOanmw-gSvHj4bMCq1qXMDALDN-SqcoPgu1DJz8vb0uLDq7XVFKCI1JDQVHmUQhURcylPXhZZrH-tS7KPw1ycLa7pD4qiMgKCBQuXXw226erPyiuN0l4Boi5zGO4kLdO8F9cQihy4jEyMtJQNo3-rYPbJi-XGH9QzuE8pEzAHhB8aybDr-4VcTd6-ddAYkB_KsGlMA9rSfsDUc0GJYt28XCKG7qg"/>
</div>
<div class="p-md flex flex-col flex-grow gap-sm bg-surface-container-low">
<div class="flex justify-between items-start">
<h3 class="font-headline-sm text-headline-sm text-primary">Ashwagandha</h3>
<span class="bg-surface-tint text-on-primary font-caption text-caption px-sm py-xs rounded-full">Stress</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">Adaptogenic root known for reducing stress and supporting adrenal function.</p>
<div class="mt-auto pt-md">
<button class="w-full py-sm px-md rounded-lg border border-primary-container text-primary-container font-label-md text-label-md uppercase hover:bg-primary-container hover:text-on-primary transition-colors">Learn More</button>
</div>
</div>
</article>
<!-- Card 2: Maca -->
<article class="bg-secondary-fixed rounded-xl overflow-hidden shadow-[0_8px_24px_rgba(6,27,14,0.05)] hover:shadow-[0_16px_40px_rgba(6,27,14,0.08)] transition-shadow duration-300 flex flex-col md:col-span-2 lg:col-span-1">
<div class="h-48 w-full bg-secondary-container relative">
<img class="object-cover w-full h-full mix-blend-multiply opacity-80 p-md" data-alt="A beautiful, high-resolution macro shot of Maca root powder and raw roots scattered gracefully across a warm oat-colored textured surface. Soft, diffused daylight casts extremely subtle shadows, creating a bright, minimalist, and natural organic feel appropriate for a high-end modern apothecary." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMO1EfEzvxFoBust7VT4RAuNKBqpHph-KNQ9UNbJjvI6kerp1eIwK-rIYouwACebuRgJdf_WX3TVgCvlK0LtsK_p9hhhOWxM8NHjsWuVtpjBkq5SHFwrKpGoCLXpgfrEYSb9UOqpNvDdKb3kmt6G56KwBU8_67_IzoKpq6ZCvdhDaOf6npdy5CdYcDKRccE5Wjqke8QlBv64-UbsVhqI2X8tKjiOJf1oMbP7cmDOVJWWuFBHBomQiEvj98haZbo1lOKzOL0zEuyQiZ"/>
</div>
<div class="p-md flex flex-col flex-grow gap-sm bg-surface-container-low">
<div class="flex justify-between items-start">
<h3 class="font-headline-sm text-headline-sm text-primary">Maca Root</h3>
<span class="bg-surface-tint text-on-primary font-caption text-caption px-sm py-xs rounded-full">Vitality</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">Andean adaptogen revered for enhancing stamina, energy, and sexual health.</p>
<div class="mt-auto pt-md">
<button class="w-full py-sm px-md rounded-lg border border-primary-container text-primary-container font-label-md text-label-md uppercase hover:bg-primary-container hover:text-on-primary transition-colors">Learn More</button>
</div>
</div>
</article>
<!-- Card 3: Tribulus -->
<article class="bg-surface-container-low rounded-xl overflow-hidden shadow-[0_8px_24px_rgba(6,27,14,0.05)] hover:shadow-[0_16px_40px_rgba(6,27,14,0.08)] transition-shadow duration-300 flex flex-col">
<div class="h-48 w-full bg-tertiary-fixed-dim relative">
<img class="object-cover w-full h-full mix-blend-multiply opacity-80 p-md" data-alt="A striking macro botanical illustration-style photograph of Tribulus terrestris leaves and small yellow flowers set against a minimalist parchment background. The image is bright, crisp, and editorial, using generous negative space to emphasize the intricate details of the plant structure in a modern light-mode context." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAX3JNWobLB5flWta0patvREw0ADbKM5Cb2IlaPNLwUZp7TflDxFUMpBYVZfK8nX5HNBpOWRfHUeJ09qB6gOttBzqJXdgWQQgOtk0mNQOqrgq7QOvYGjtD6PGHpdZF6IjUjiKSe_x8uNuPenmM89c-F_8xXANojKedIfED8IwCrp5DB36wkIT34bAYtSsrCjGy9ImA1coRMe3mkkSsnEwQu2fhKvwX362lAEr8phHrzi-nkBPJsF76SrCxpxuaXraIo5PPGDoWWphbV"/>
</div>
<div class="p-md flex flex-col flex-grow gap-sm bg-surface-container-low">
<div class="flex justify-between items-start">
<h3 class="font-headline-sm text-headline-sm text-primary">Tribulus</h3>
<span class="bg-surface-tint text-on-primary font-caption text-caption px-sm py-xs rounded-full">Hormones</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">Traditionally used to support healthy hormone levels and invigorate circulation.</p>
<div class="mt-auto pt-md">
<button class="w-full py-sm px-md rounded-lg border border-primary-container text-primary-container font-label-md text-label-md uppercase hover:bg-primary-container hover:text-on-primary transition-colors">Learn More</button>
</div>
</div>
</article>
<!-- Card 4: Ginseng -->
<article class="bg-surface-container-low rounded-xl overflow-hidden shadow-[0_8px_24px_rgba(6,27,14,0.05)] hover:shadow-[0_16px_40px_rgba(6,27,14,0.08)] transition-shadow duration-300 flex flex-col">
<div class="h-48 w-full bg-tertiary-fixed-dim relative">
<img class="object-cover w-full h-full mix-blend-multiply opacity-80 p-md" data-alt="A clean, minimalist flat-lay photograph of Panax Ginseng root on a warm, organic linen backdrop. The lighting is soft and shadowless, highlighting the earthy textures of the ginseng against the pristine, airy surroundings. The visual style embodies a sophisticated, clinical-meets-traditional herbalism brand identity." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1nUiavNotOyAZbzSpjzWJVQYya2dg6EZ9YFCJMeBveqrnh3SBUfuXXKOMmoCnf1PZh5lloCM2xibzZSuJ-nPh5bkhPYcKX7zRFgjwXJQF_QHbZGkhPcdGQeAHq5Pl3IcvVVV9eXj1etNfkQ9iWQswoJfxKI0Lhmw1daAqEihqajIv6Rt52GpvOKBODwSLAfF3zphA17vYNvu03vhv17Sx10INhZw2kX9fjDItuRSM464iAU5Mn1U81_AG8a8UD7YXndatxwCaCpIv"/>
</div>
<div class="p-md flex flex-col flex-grow gap-sm bg-surface-container-low">
<div class="flex justify-between items-start">
<h3 class="font-headline-sm text-headline-sm text-primary">Panax Ginseng</h3>
<span class="bg-surface-tint text-on-primary font-caption text-caption px-sm py-xs rounded-full">Vitality</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">A potent restorative herb used to improve physical stamina and mental focus.</p>
<div class="mt-auto pt-md">
<button class="w-full py-sm px-md rounded-lg border border-primary-container text-primary-container font-label-md text-label-md uppercase hover:bg-primary-container hover:text-on-primary transition-colors">Learn More</button>
</div>
</div>
</article>
</section>
</div>
</main>
<!-- Footer -->
<footer class="bg-primary dark:bg-primary-container text-on-primary dark:text-on-primary-container w-full mt-auto">
<div class="grid grid-cols-1 md:grid-cols-4 gap-lg px-gutter py-xl max-w-container-max mx-auto">
<div class="md:col-span-1 flex flex-col gap-sm">
<span class="font-display-lg text-display-lg text-on-primary">Verdant Apothecary</span>
</div>
<div class="md:col-span-2 flex flex-wrap gap-md justify-start md:justify-center items-center">
<a class="font-label-md text-label-md text-on-primary/80 hover:text-on-primary transition-opacity" href="#">Contact Us</a>
<a class="font-label-md text-label-md text-on-primary/80 hover:text-on-primary transition-opacity" href="#">Shipping</a>
<a class="font-label-md text-label-md text-on-primary/80 hover:text-on-primary transition-opacity" href="#">Terms of Service</a>
<a class="font-label-md text-label-md text-on-primary/80 hover:text-on-primary transition-opacity" href="#">Privacy Policy</a>
<a class="font-label-md text-label-md text-on-primary/80 hover:text-on-primary transition-opacity" href="#">Wholesale</a>
</div>
<div class="md:col-span-1 flex items-end justify-start md:justify-end">
<p class="font-body-md text-body-md text-on-primary/80">© 2024 Verdant Apothecary. Formulated for Holistic Wellbeing.</p>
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
