import { ArrowRight, Check, ClipboardCheck, Wrench, Store } from "lucide-react";
import { services, type ServiceName } from "@/data/services";

const icons = [ClipboardCheck, Wrench, Store];

export const Services = ({ onSelect }: { onSelect: (service: ServiceName) => void }) => (
  <section id="services" className="px-5 py-16 sm:py-24">
    <div className="max-w-7xl mx-auto">
      <div className="max-w-3xl mb-10">
        <p className="text-sm font-bold uppercase tracking-widest text-waypoint-navy/70 mb-3">Services</p>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-waypoint-navy">Start where your store is.</h2>
        <p className="mt-4 text-lg text-foreground/75 leading-relaxed">From a technical assessment to custom theme development and a full dropshipping storefront, choose the help you need. We’ll agree on the scope before work begins.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = icons[index];
          return (
            <article key={service.id} className="flex flex-col rounded-2xl border border-border bg-card shadow-sm p-6 sm:p-8">
              <Icon className="w-9 h-9 text-primary mb-5" aria-hidden="true" />
              <h3 className="text-2xl font-bold text-waypoint-navy">{service.name}</h3>
              <div className="mt-4 flex flex-wrap items-baseline gap-x-2">
                {index !== 0 && <span className="text-sm font-medium text-foreground/65">From</span>}
                <span className="text-4xl font-bold tracking-tight">{service.price}</span>
                <span className="text-sm text-foreground/65">USD</span>
              </div>
              <p className="mt-4 mb-6 leading-relaxed text-foreground/75">{service.intro}</p>
              <ul className="space-y-3 mb-7 text-sm leading-relaxed">
                {service.features.map((feature) => (
                  <li key={feature} className="flex gap-2"><Check className="w-5 h-5 shrink-0 text-waypoint-navy" aria-hidden="true" /><span>{feature}</span></li>
                ))}
              </ul>
              <a href="#contact" onClick={() => onSelect(service.name)} className="mt-auto rounded-lg min-h-12 font-semibold px-4 py-3 bg-waypoint-navy text-white hover:bg-waypoint-slate inline-flex items-center justify-between">
                Inquire about {service.name} <ArrowRight className="w-5 h-5 shrink-0 ml-2" aria-hidden="true" />
              </a>
            </article>
          );
        })}
      </div>
      <p className="mt-7 max-w-4xl text-sm leading-relaxed text-foreground/70">
        Final scope and cost are agreed before work begins. Shopify subscriptions, domains, paid themes, apps, larger catalogs and complex development are quoted separately where applicable. Our services focus on storefront development and technical operations; advertising and marketing management are not included. Services do not guarantee sales, rankings or supplier approval.
      </p>
    </div>
  </section>
);
