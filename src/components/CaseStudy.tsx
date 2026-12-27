import { ArrowUpRight, Check } from "lucide-react";

export const CaseStudy = () => (
  <section id="case-study" className="px-5 py-16 sm:py-24 bg-white border-y border-border">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-[.85fr_1.15fr] gap-10 lg:gap-16 items-start">
      <div>
        <p className="text-sm font-bold uppercase tracking-widest text-waypoint-navy/70 mb-3">Case study · Owner-operated store</p>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-waypoint-navy">The YardSpace Co.</h2>
        <p className="mt-5 text-lg leading-relaxed text-foreground/80">
          A Shopify retailer focused on practical home preparedness, with products across power, water, food preservation, and storage and shelter.
        </p>
        <p className="mt-5 leading-relaxed text-foreground/80">
          Founder April Dockery’s experience building and managing YardSpace brings a merchant’s perspective to Waypoint’s work. This is a working storefront, not a demo store.
        </p>
        <h3 className="text-lg font-bold mt-8 mb-4">Work behind the storefront</h3>
        <ul className="space-y-3">
          {["Storefront design and category navigation", "Supplier research and catalog organization", "Product pricing, availability and delivery information", "Customer resources and shopping experience improvements"].map(item => (
            <li key={item} className="flex gap-3 leading-relaxed"><Check className="w-5 h-5 shrink-0 text-primary" aria-hidden="true" /><span>{item}</span></li>
          ))}
        </ul>
        <a href="https://theyardspaceco.com/" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex gap-2 items-center font-semibold text-waypoint-navy underline underline-offset-4">
          Visit the live store <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
      <figure className="rounded-xl border border-border overflow-hidden bg-background shadow-sm">
        <img src="/yardspace-product.jpg" loading="lazy" width="1165" height="975" alt="YardSpace product layout showing its product information, price, stock, estimated delivery, add-to-cart, and trust information" className="w-full h-auto block" />
        <figcaption className="px-4 py-3 text-xs text-foreground/70">Actual product-page screenshot, December 27, 2026. Illustrative design example; product price and availability may change.</figcaption>
      </figure>
    </div>
  </section>
);
