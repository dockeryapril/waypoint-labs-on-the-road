import { MapPin } from "lucide-react";

const links = [
  ["Services", "#services"],
  ["Case Study", "#case-study"],
  ["Technical Work", "#technical-work"],
  ["Projects", "#projects"],
  ["About", "#about"],
] as const;

export const Header = () => (
  <header className="bg-card border-b border-border">
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
      <a href="#home" aria-label="Waypoint Labs home" className="flex items-center gap-2 text-waypoint-navy font-bold tracking-tight text-xl">
        <MapPin className="w-6 h-6 text-primary" aria-hidden="true" /> Waypoint Labs
      </a>
      <nav aria-label="Main navigation" className="order-3 md:order-none w-full md:w-auto flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
        {links.map(([label, href]) => (
          <a key={href} href={href} className="hover:underline underline-offset-4">{label}</a>
        ))}
      </nav>
      <a href="#contact" className="rounded-lg bg-waypoint-navy text-white font-medium text-sm px-4 py-2.5 hover:bg-waypoint-slate focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
        Get in touch
      </a>
    </div>
  </header>
);
