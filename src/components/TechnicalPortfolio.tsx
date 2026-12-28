import { ArrowRight, ArrowUpRight, Code2, Truck } from "lucide-react";
import type { ServiceName } from "@/data/services";

// Selected verbatim lines from YardSpace's active Shopify theme; omitted branches are not reproduced.
const excerpts = [
  {
    label: "Read a product-specific estimate",
    code: "{%- assign yard_ship_window = product.metafields.custom.shipping_estimate.value -%}",
    explanation: "A product metafield holds the merchant-maintained delivery wording, rather than relying on a single storewide timeframe.",
  },
  {
    label: "Check whether to show it",
    code: "{%- if yard_ship_window != blank and product.available -%}\n  {%- unless product.tags contains 'preorder' or product.tags contains 'backorder' or product.tags contains 'presale' -%}",
    explanation: "The standard estimate is shown only when a value exists and the product is available in Shopify, rather than on preorder or backorder listings.",
  },
  {
    label: "Render the estimate",
    code: '<p class="yard-shipping-estimate" style="margin: .4rem 0 0; line-height: 1.45;">{{ yard_ship_window | escape }}</p>',
    explanation: "The storefront displays the saved estimate as escaped text near the purchase controls.",
  },
] as const;

const examples = [
  {
    name: "Jackery portable power station",
    image: "/yardspace-delivery-jackery.jpg",
    width: 465, height: 242,
    alt: "Actual YardSpace product page: processing 1–2 business days, delivery usually 3–5 business days, displayed above Add to cart.",
    label: "December 27, 2026 · Actual storefront crop",
    url: "https://theyardspaceco.com/products/jackery-explorer-1000-v2-portable-power-station",
  },
  {
    name: "SunGoldPower 20kW solar kit",
    image: "/yardspace-delivery-sungold.jpg",
    width: 480, height: 241,
    alt: "Actual YardSpace theme: processing 3–5 working days, delivery usually 6–10 days, complete kit shipment note displayed above Add to cart.",
    label: "December 28, 2026 · Active theme capture",
    url: "https://theyardspaceco.com/products/20kw-off-grid-solar-kit-with-32-450w-panels-30-72-32-14kwh-battery",
  },
] as const;

export const TechnicalPortfolio = ({ onSelect }: { onSelect: (service: ServiceName) => void }) => (
  <section id="technical-work" className="px-5 py-16 sm:py-24 bg-card border-b border-border">
    <div className="max-w-7xl mx-auto">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-widest text-waypoint-navy/70 mb-3">Technical portfolio</p>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-waypoint-navy">Custom features, built for real businesses.</h2>
        <p className="mt-4 text-lg leading-relaxed text-foreground/80">A closer look at a real Shopify feature developed for The YardSpace Co.</p>
      </div>
      <article className="mt-9 rounded-2xl bg-white border border-border overflow-hidden shadow-sm">
        <header className="p-6 sm:p-9 border-b border-border">
          <div className="flex gap-3 items-center text-xs font-bold uppercase tracking-widest text-waypoint-navy/70"><Truck className="w-6 h-6 text-primary" aria-hidden="true" /> Shopify theme development · Delivery information</div>
          <h3 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-waypoint-navy">Supplier-specific delivery estimates</h3>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <div><h4 className="font-bold mb-2 text-waypoint-navy">The problem</h4><p className="text-sm leading-relaxed text-foreground/80">Different suppliers have different processing and transit windows. Generic shipping information leaves customers guessing.</p></div>
            <div><h4 className="font-bold mb-2 text-waypoint-navy">The solution</h4><p className="text-sm leading-relaxed text-foreground/80">A custom Shopify Liquid feature reads the timing saved for each product and applies rules to decide when to display it.</p></div>
            <div><h4 className="font-bold mb-2 text-waypoint-navy">The result</h4><p className="text-sm leading-relaxed text-foreground/80">Customers see the relevant processing and delivery estimate near the buy button. The merchant can update product-specific timing from Shopify.</p></div>
          </div>
        </header>
        <div className="p-6 sm:p-9">
          <p className="text-xs uppercase tracking-widest font-bold text-waypoint-navy/70 mb-4">What customers see</p>
          <div className="grid md:grid-cols-2 gap-5">
            {examples.map(example => (
              <figure key={example.name} className="rounded-xl border border-border overflow-hidden bg-background">
                <figcaption className="p-4 font-bold text-waypoint-navy">{example.name}</figcaption>
                <div className="bg-white px-2 border-y border-border"><img src={example.image} width={example.width} height={example.height} alt={example.alt} className="block w-full h-auto" loading="lazy" /></div>
                <div className="p-4 flex flex-wrap justify-between gap-2 items-center"><span className="text-xs text-foreground/70">{example.label}</span><a className="inline-flex gap-1 items-center text-sm text-waypoint-navy font-semibold underline underline-offset-4" href={example.url} target="_blank" rel="noopener noreferrer">View product <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a></div>
              </figure>
            ))}
          </div>
          <p className="text-xs leading-relaxed text-foreground/65 mt-3">Screenshots capture the store's displayed estimates on the dates shown. Estimates are not guaranteed delivery dates and may change.</p>
          <div className="mt-8 sm:mt-10 bg-waypoint-navy text-white rounded-2xl p-5 sm:p-8">
            <div className="flex gap-2 items-center text-waypoint-yellow font-bold text-xs uppercase tracking-widest"><Code2 className="w-5 h-5" aria-hidden="true" /> Under the hood · Shopify Liquid</div>
            <h4 className="mt-3 text-2xl font-bold">The real code behind the feature</h4>
            <p className="mt-2 text-sm text-white/75 leading-relaxed">Selected excerpts from the active YardSpace theme, verified December 28, 2026. Additional product and supplier-specific logic is omitted for clarity.</p>
            <div className="mt-6 grid gap-5">
              {excerpts.map(excerpt => <div key={excerpt.label}>
                <p className="text-sm font-semibold text-waypoint-yellow">{excerpt.label}</p>
                <pre className="mt-2 rounded-lg border border-white/20 bg-black/25 px-3 py-4 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap break-words overflow-x-auto"><code>{excerpt.code}</code></pre>
                <p className="mt-2 text-sm text-white/80 leading-relaxed">{excerpt.explanation}</p>
              </div>)}
            </div>
            <div className="mt-8 border-t border-white/20 pt-5">
              <p className="font-semibold text-lg text-white">You don't need to know how to code to get the functionality your business needs.</p>
              <p className="mt-2 text-white/80 leading-relaxed">Tell us what you want your Shopify store to do. We can develop a custom solution around your needs and help you understand how to manage it.</p>
              <a href="#contact" onClick={() => onSelect("Custom Theme Features & Fixes")} className="mt-5 inline-flex gap-2 items-center rounded-lg bg-waypoint-yellow text-waypoint-navy px-5 py-3 font-semibold">Discuss a custom feature <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>
);
