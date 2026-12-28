import { ArrowRight, MapPin } from "lucide-react";

export const Hero = () => (
  <section id="home" className="relative bg-waypoint-yellow text-waypoint-navy px-5 py-16 sm:py-24 lg:py-28 overflow-hidden">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.15fr_.85fr] gap-12 lg:gap-20 items-center">
      <div className="space-y-7">
        <div className="flex items-center gap-2 text-sm font-bold tracking-widest uppercase">
          <MapPin className="w-5 h-5 text-waypoint-navy" aria-hidden="true" />
          Custom Shopify &amp; E-commerce Development
        </div>
        <h1 className="text-[clamp(2.7rem,6vw,5.25rem)] leading-[1.03] font-bold tracking-tight max-w-3xl">
          Technical Shopify solutions<br className="hidden sm:block" /> for dropshipping stores.
        </h1>
        <p className="text-lg sm:text-xl leading-relaxed max-w-xl text-waypoint-navy/85">
          Audit your storefront, add custom theme functionality or build a supplier-driven Shopify store. Get hands-on technical support from someone who runs a dropshipping business, too.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a href="#services" className="inline-flex min-h-12 items-center justify-center rounded-lg px-6 py-3 bg-waypoint-navy text-white font-semibold hover:bg-waypoint-slate">
            Explore services <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
          </a>
          <a href="#case-study" className="inline-flex min-h-12 items-center justify-center rounded-lg px-6 py-3 border-2 border-waypoint-navy font-semibold hover:bg-waypoint-navy/10">
            See our work
          </a>
        </div>
      </div>
      <div className="rounded-2xl border border-waypoint-navy/15 bg-card p-5 sm:p-7 shadow-lg">
        <p className="text-xs font-bold uppercase tracking-widest text-waypoint-navy/65 mb-4">Featured work · The YardSpace Co.</p>
        <div className="overflow-hidden rounded-lg border border-border bg-white">
          <div className="flex gap-1.5 px-3 py-2 border-b bg-white" aria-hidden="true">
            <span className="w-2 h-2 rounded-full bg-waypoint-pink" /><span className="w-2 h-2 rounded-full bg-waypoint-yellow" /><span className="w-2 h-2 rounded-full bg-slate-300" />
          </div>
          <img src="/yardspace-home-clean.jpg" width="1332" height="916" alt="The YardSpace Co. Shopify homepage with its preparedness hero and category navigation" className="block w-full h-auto" />
        </div>
        <p className="mt-4 text-sm leading-relaxed text-waypoint-navy">An owner-operated Shopify store, built around home preparedness and self sufficiency.</p>
      </div>
    </div>
  </section>
);
