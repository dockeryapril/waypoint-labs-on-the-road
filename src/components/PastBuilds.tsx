import { ArrowUpRight, Check } from "lucide-react";

export const PastBuilds = () => (
  <section id="past-builds" className="px-5 py-16 sm:py-24 bg-background border-b border-border">
    <div className="max-w-7xl mx-auto">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-widest text-waypoint-navy/70 mb-3">Past Projects</p>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-waypoint-navy">Selected Shopify Builds</h2>
        <p className="mt-5 text-lg leading-relaxed text-foreground/80">A look at storefronts we’ve developed across different product niches and business models.</p>
      </div>
      <article className="mt-9 rounded-2xl bg-white border border-border overflow-hidden shadow-sm">
        <header className="p-6 sm:p-9 border-b border-border">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-bold uppercase tracking-widest text-waypoint-navy/70">2019 · Shopify starter store</p>
            <span className="inline-flex items-center gap-2 rounded-full bg-waypoint-yellow px-3 py-1.5 font-bold text-sm text-waypoint-navy"><Check className="w-4 h-4" aria-hidden="true"/>Built &amp; sold</span>
          </div>
          <h3 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-waypoint-navy">Nomad Hustler Co.</h3>
          <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-foreground/80">A Shopify starter store featuring technology, travel and everyday accessories. Developed as a ready-to-launch brand for resale and subsequently sold to a new owner.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {["Brand identity", "Shopify storefront design", "Product collections and navigation"].map(item => <div key={item} className="rounded-lg bg-background border border-border px-4 py-3 flex items-center gap-2 text-sm font-medium"><Check className="w-4 h-4 text-primary shrink-0" aria-hidden="true"/>{item}</div>)}
          </div>
        </header>
        <div className="p-6 sm:p-9">
          <p className="text-xs font-bold uppercase tracking-widest text-waypoint-navy/70 mb-4">Original storefront imagery</p>
          <div className="grid md:grid-cols-[1.15fr_.85fr] gap-5 items-start">
            <figure className="rounded-xl bg-card border border-border overflow-hidden">
              <a href="/nomad-hustler-homepage.webp" target="_blank" rel="noopener noreferrer" aria-label="View full-size Nomad Hustler storefront homepage"><img src="/nomad-hustler-homepage.webp" width="1400" height="933" alt="Original Nomad Hustler Co. Shopify homepage featuring the brand logo, navigation, and a lifestyle hero image" className="block w-full h-auto"/></a>
              <figcaption className="px-4 py-3 text-sm font-medium text-waypoint-navy">Storefront homepage</figcaption>
            </figure>
            <figure className="rounded-xl bg-card border border-border overflow-hidden">
              <a href="/nomad-hustler-collections.webp" target="_blank" rel="noopener noreferrer" aria-label="View full-size Nomad Hustler product collections"><img src="/nomad-hustler-collections.webp" width="1400" height="933" alt="Original Nomad Hustler Co. storefront with bags, camera accessories, laptop accessories, headphones, and other collections" className="block w-full h-auto"/></a>
              <figcaption className="px-4 py-3 text-sm font-medium text-waypoint-navy">Product collections</figcaption>
            </figure>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs leading-relaxed text-foreground/70">Original project imagery published January 6, 2019.</p>
            <a href="https://www.behance.net/gallery/74485101/Nomad-Hustler-Co-Ecommerce-Branding" target="_blank" rel="noopener noreferrer" className="inline-flex gap-2 items-center text-sm font-semibold text-waypoint-navy underline underline-offset-4">View original project <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
          </div>
        </div>
      </article>
    </div>
  </section>
);
