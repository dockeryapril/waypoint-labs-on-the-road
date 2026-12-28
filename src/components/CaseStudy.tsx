import { ArrowUpRight, Check, TrendingUp, ReceiptText } from "lucide-react";

export const CaseStudy = () => (
  <section id="case-study" className="px-5 py-16 sm:py-24 bg-white border-y border-border">
    <div className="max-w-7xl mx-auto">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-widest text-waypoint-navy/70 mb-3">Case Study · Owner-operated store</p>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-waypoint-navy">The YardSpace Co.</h2>
        <p className="mt-5 text-lg leading-relaxed text-foreground/80">A working Shopify retailer built around practical home preparedness, with products across power, water, food preservation, and storage and shelter.</p>
      </div>
      <div className="mt-9 rounded-2xl bg-waypoint-navy text-white p-6 sm:p-10 lg:p-12">
        <p className="font-bold uppercase tracking-widest text-waypoint-yellow text-xs flex gap-2 items-center"><TrendingUp className="w-4 h-4" aria-hidden="true" /> Early sales milestones</p>
        <div className="grid lg:grid-cols-[1.1fr_.9fr] gap-8 mt-5 items-end">
          <div>
            <div className="text-[clamp(2.7rem,8vw,5.6rem)] font-bold tracking-tight leading-none text-waypoint-yellow">$6,740.05</div>
            <h3 className="mt-4 text-xl sm:text-2xl font-semibold">Sales in the first 25 calendar days of recorded sales.</h3>
            <p className="mt-3 text-sm text-white/75">October 30–November 23, 2026</p>
          </div>
          <dl className="grid grid-cols-2 gap-3">
            {[{ value: "6", label: "Paid orders · all fulfilled by Dec. 28" }, { value: "$1,123.34", label: "Average order value" }].map(({value,label}) => (
              <div key={label} className="p-4 sm:p-5 border border-white/20 rounded-xl bg-white/5"><dd className="text-xl sm:text-3xl font-bold tracking-tight text-waypoint-yellow">{value}</dd><dt className="mt-2 text-sm text-white/80">{label}</dt></div>
            ))}
          </dl>
        </div>
      </div>
      <figure className="mt-6 rounded-xl bg-card border border-border overflow-hidden shadow-sm">
        <div className="px-5 py-4 sm:px-7 flex flex-wrap gap-2 items-center justify-between">
          <h3 className="text-lg font-bold text-waypoint-navy">Verified Shopify sales</h3>
          <span className="text-xs bg-background border border-border text-foreground/75 px-2.5 py-1 rounded-full">Actual Shopify Analytics screenshot</span>
        </div>
        <div className="bg-white border-y border-border">
          <img src="/yardspace-sales-proof.png" width="1138" height="610" alt="Shopify Analytics for October 30 through November 23, 2026: $6,740.05 total sales, six orders, five orders fulfilled during the reporting period." className="block w-full h-auto" />
        </div>
        <figcaption className="px-5 py-4 sm:px-7 text-xs text-foreground/70">Original Shopify Analytics screenshot for Oct 30–Nov 23. Five orders were fulfilled within the reporting period; all six paid orders were confirmed fulfilled by Dec 28.</figcaption>
      </figure>
      <div className="mt-6 rounded-xl bg-card border border-border p-5 sm:p-7 shadow-sm grid sm:grid-cols-[auto_1fr] gap-5 sm:gap-8 items-center">
        <div>
          <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-widest text-waypoint-navy/70"><ReceiptText className="w-4 h-4" aria-hidden="true" /> First paid order</div>
          <div className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-waypoint-navy">$1,405.05</div>
          <p className="mt-1 text-sm text-foreground/70">October 30, 2026</p>
        </div>
        <p className="leading-relaxed text-foreground/80">The first sale arrived before paid advertising. The customer journey included Google discovery, an email signup and the welcome offer.</p>
      </div>
      <p className="mt-4 text-xs text-foreground/65 max-w-4xl">Source: Shopify records, October 30–November 23, 2026 (inclusive). Sales, not profit; the first sale preceded paid advertising, not necessarily subsequent sales. These are results from our own store and do not guarantee client results.</p>
      <div className="mt-12 sm:mt-16 grid lg:grid-cols-[.85fr_1.15fr] gap-10 lg:gap-16 items-start">
        <div>
          <p className="font-bold uppercase text-xs tracking-widest text-waypoint-navy/70 mb-3">The work behind the results</p>
          <h3 className="text-3xl font-bold tracking-tight text-waypoint-navy">From storefront to actual business operations.</h3>
          <p className="mt-4 leading-relaxed text-foreground/80">YardSpace's preparedness-focused transition was documented by September 12, 2026. Founder April Dockery built and manages the store, bringing a merchant's perspective to Waypoint's work.</p>
          <dl className="mt-6 grid grid-cols-2 gap-3">
            {[{value:"194",label:"Published products · 272 variants"},{value:"7",label:"Supplier brands represented"}].map(({value,label}) => <div key={label} className="rounded-xl bg-card border border-border px-4 py-4"><dd className="text-3xl font-bold tracking-tight text-waypoint-navy">{value}</dd><dt className="mt-1 text-sm text-foreground/75">{label}</dt></div>)}
          </dl>
          <p className="mt-3 text-xs text-foreground/65">Catalog snapshot: December 27, 2026.</p>
          <ul className="mt-6 space-y-3">
            {["Storefront design and category navigation", "Supplier research and catalog organization", "Product pricing, availability and delivery information", "Customer resources and shopping experience improvements"].map(item => <li key={item} className="flex gap-3 leading-relaxed"><Check className="w-5 h-5 shrink-0 text-primary" aria-hidden="true" /><span>{item}</span></li>)}
          </ul>
          <a href="https://theyardspaceco.com/" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex gap-2 items-center font-semibold text-waypoint-navy underline underline-offset-4">Visit the live store <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
        </div>
        <figure className="rounded-xl border border-border overflow-hidden bg-background shadow-sm">
          <img src="/yardspace-product.jpg" loading="lazy" width="1165" height="975" alt="YardSpace product layout showing product information, price, stock, estimated delivery, add-to-cart, and trust information" className="w-full h-auto block" />
          <figcaption className="px-4 py-3 text-xs text-foreground/70">Actual product-page screenshot, December 27, 2026. Product price and availability may change.</figcaption>
        </figure>
      </div>
    </div>
  </section>
);
