import { ArrowUpRight, Check } from "lucide-react";

export const CaseStudy = () => (
  <section id="case-study" className="px-5 py-16 sm:py-24 bg-white border-y border-border">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-[.85fr_1.15fr] gap-10 lg:gap-16 items-start">
      <div>
        <p className="text-sm font-bold uppercase tracking-widest text-waypoint-navy/70 mb-3">Case Study · Owner-operated store</p>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-waypoint-navy">The YardSpace Co.</h2>
        <p className="mt-5 text-lg leading-relaxed text-foreground/80">
          A Shopify retailer focused on practical home preparedness, with products across power, water, food preservation, and storage and shelter.
        </p>
        <p className="mt-5 leading-relaxed text-foreground/80">
          Founder April Dockery’s experience building and managing YardSpace brings a merchant’s perspective to Waypoint’s work. This is a working storefront, not a demo store.
        </p>
        <h3 className="text-lg font-bold mt-8 mb-4">Store milestones</h3>
        <p className="mb-4 leading-relaxed text-foreground/80">
          YardSpace’s preparedness-focused transition was documented by September 12, 2026. On October 30, 2026, it recorded its first verified paid order, without paid advertising. The first customer journey included Google discovery, an email signup, and the welcome offer.
        </p>
        <dl className="grid grid-cols-2 gap-3">
          {[
            { value: "$6.7K", label: "Sales in the first 25 calendar days of recorded sales" },
            { value: "6", label: "Paid and fulfilled orders in that period" },
            { value: "194", label: "Published products · 272 variants" },
            { value: "7", label: "Supplier brands represented" },
          ].map(({ value, label }) => (
            <div key={label} className="rounded-xl bg-card border border-border px-4 py-4">
              <dd className="text-2xl sm:text-3xl font-bold tracking-tight text-waypoint-navy">{value}</dd>
              <dt className="mt-1 text-xs sm:text-sm text-foreground/75">{label}</dt>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs text-foreground/65">Sales period: October 30–November 23, 2026 (inclusive). Sales, not profit. Catalog snapshot: December 27, 2026. Source: Shopify records.</p>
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
