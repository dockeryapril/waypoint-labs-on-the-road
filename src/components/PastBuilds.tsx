import { Check, Plus } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const gallery = [
  {
    src: "/nomad-hustler-homepage.webp",
    caption: "Storefront homepage",
    alt: "Original Nomad Hustler Co. Shopify homepage featuring the brand logo, navigation, and a lifestyle hero image",
  },
  {
    src: "/nomad-hustler-collections.webp",
    caption: "Product collections",
    alt: "Original Nomad Hustler Co. storefront with bags, camera accessories, laptop accessories, headphones, and other collections",
  },
  {
    src: "/nomad-hustler-laptop-collection.webp",
    caption: "Laptop accessories collection",
    alt: "Original Nomad Hustler Co. laptop accessories collection page with category banner, product grid and sorting controls",
  },
  {
    src: "/nomad-hustler-instagram.webp",
    caption: "Instagram profile (2019)",
    alt: "Historical Nomad Hustler Co. Instagram profile screenshot showing branded content",
  },
];

const reelPlugGallery = [
  {
    "src": "/reel-plug-homepage.webp",
    "caption": "Storefront homepage",
    "alt": "Original The Reel Plug Fishing Co. Shopify homepage with fishing category navigation and embedded brand video",
    "width": 1400,
    "height": 718
  },
  {
    "src": "/reel-plug-product.webp",
    "caption": "Product page",
    "alt": "Original Reel Plug branded mug product page with pricing and purchase controls",
    "width": 1200,
    "height": 657
  },
  {
    "src": "/reel-plug-baits.webp",
    "caption": "Branded fishing baits",
    "alt": "Original photograph of soft plastic baits and The Reel Plug brand sticker",
    "width": 600,
    "height": 688
  },
  {
    "src": "/reel-plug-dashboard.svg",
    "caption": "Shopify sales dashboard",
    "alt": "Original cropped Shopify dashboard showing $2.79K in sales from one order",
    "width": 960,
    "height": 442
  }
];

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
            <span className="inline-flex items-center gap-2 rounded-full bg-waypoint-yellow px-3 py-1.5 font-bold text-sm text-waypoint-navy"><Check className="w-4 h-4" aria-hidden="true"/>Built &amp; Sold</span>
          </div>
          <h3 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-waypoint-navy">Nomad Hustler Co.</h3>
          <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-foreground/80">A Shopify starter store featuring technology, travel and everyday accessories. Developed as a ready-to-launch brand for resale and subsequently sold to a new owner.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {["Brand identity", "Shopify storefront design", "Product collections and navigation"].map(item => <div key={item} className="rounded-lg bg-background border border-border px-4 py-3 flex items-center gap-2 text-sm font-medium"><Check className="w-4 h-4 text-primary shrink-0" aria-hidden="true"/>{item}</div>)}
          </div>
        </header>
        <div className="p-6 sm:p-9">
          <p className="text-xs font-bold uppercase tracking-widest text-waypoint-navy/70 mb-4">Original project imagery <span className="font-medium normal-case tracking-normal block md:inline mt-1 md:mt-0">· Select any image to enlarge</span></p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {gallery.map((item) => (
              <figure key={item.src} className="rounded-xl bg-card border border-border overflow-hidden">
                <Dialog>
                  <DialogTrigger asChild>
                    <button type="button" aria-label={`Enlarge ${item.caption}`} className="block relative w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:-outline-offset-2">
                      <img src={item.src} width="1400" height="933" alt={item.alt} className="block w-full h-auto aspect-[1400/933] object-contain bg-[#f6f6f6]" loading="lazy" />
                      <span aria-hidden="true" className="absolute right-1.5 bottom-1.5 md:right-2.5 md:bottom-2.5 flex items-center justify-center rounded-full w-[26px] h-[26px] md:w-[30px] md:h-[30px] bg-white text-waypoint-navy shadow-md"><Plus className="w-5 h-5" /></span>
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-w-[min(96vw,1200px)] w-[96vw] p-3 sm:p-5 gap-2 rounded-lg">
                    <DialogTitle className="pr-8 text-base text-waypoint-navy">{item.caption}</DialogTitle>
                    <DialogDescription className="sr-only">Original Nomad Hustler Co. project image, enlarged.</DialogDescription>
                    <img src={item.src} alt={item.alt} width="1400" height="933" className="w-full h-auto max-h-[78vh] object-contain" />
                  </DialogContent>
                </Dialog>
                <figcaption className="p-2.5 md:px-4 md:py-3 text-[13px] leading-snug min-h-[44px] font-medium text-waypoint-navy">{item.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs leading-relaxed text-foreground/70">Original project imagery published January 6, 2019.</p>
          </div>
        </div>
      </article>
      <article id="reel-plug-project" className="mt-9 rounded-2xl bg-white border border-border overflow-hidden shadow-sm">
        <header className="p-6 sm:p-9 border-b border-border">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-bold uppercase tracking-widest text-waypoint-navy/70">2021 · Shopify fishing store</p>
            <span className="inline-flex items-center gap-2 rounded-full bg-waypoint-yellow px-3 py-1.5 font-bold text-sm text-waypoint-navy"><Check className="w-4 h-4" aria-hidden="true"/>Built &amp; Operated</span>
          </div>
          <h3 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-waypoint-navy">The Reel Plug Fishing Co.</h3>
          <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-foreground/80">An owner-operated Shopify fishing store, developed from the ground up with a curated product catalog, direct bait supplier sourcing and dropshipping partnerships.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {["Shopify storefront development", "Product catalog & bait sourcing", "Dropshipping supplier partnerships"].map(item => <div key={item} className="rounded-lg bg-background border border-border px-4 py-3 flex items-center gap-2 text-sm font-medium"><Check className="w-4 h-4 text-primary shrink-0" aria-hidden="true"/>{item}</div>)}
          </div>
        </header>
        <div className="p-6 sm:p-9">
          <p className="text-xs font-bold uppercase tracking-widest text-waypoint-navy/70 mb-4">Original project imagery <span className="font-medium normal-case tracking-normal block md:inline mt-1 md:mt-0">· Select any image to enlarge</span></p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {reelPlugGallery.map((item) => (
              <figure key={item.src} className="rounded-xl bg-card border border-border overflow-hidden">
                <Dialog>
                  <DialogTrigger asChild>
                    <button type="button" aria-label={`Enlarge ${item.caption}`} className="block relative w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:-outline-offset-2">
                      <img src={item.src} width={item.width} height={item.height} alt={item.alt} className="block w-full h-auto aspect-[1400/933] object-contain bg-[#f6f6f6]" loading="lazy" />
                      <span aria-hidden="true" className="absolute right-1.5 bottom-1.5 md:right-2.5 md:bottom-2.5 flex items-center justify-center rounded-full w-[26px] h-[26px] md:w-[30px] md:h-[30px] bg-white text-waypoint-navy shadow-md"><Plus className="w-5 h-5" /></span>
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-w-[min(96vw,1200px)] w-[96vw] p-3 sm:p-5 gap-2 rounded-lg">
                    <DialogTitle className="pr-8 text-base text-waypoint-navy">{item.caption}</DialogTitle>
                    <DialogDescription className="sr-only">Original The Reel Plug Fishing Co. project image, enlarged.</DialogDescription>
                    <img src={item.src} alt={item.alt} width={item.width} height={item.height} className="w-full h-auto max-h-[78vh] object-contain" />
                  </DialogContent>
                </Dialog>
                <figcaption className="p-2.5 md:px-4 md:py-3 text-[13px] leading-snug min-h-[44px] font-medium text-waypoint-navy">{item.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-5 rounded-lg bg-background border border-border px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-waypoint-navy">$2.79K in sales from one order</p>
            <p className="text-xs leading-relaxed text-foreground/70">Shopify dashboard, June 20, 2021.</p>
          </div>
        </div>
      </article>
    </div>
  </section>
);
