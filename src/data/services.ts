export const services = [
  {
    id: "audit",
    name: "Technical Store Audit",
    price: "$149",
    qualifier: "Fixed price",
    intro: "Find what is holding your Shopify storefront back before you spend money on development.",
    features: [
      "Homepage, mobile usability and navigation review",
      "Technical review of up to 5 product pages",
      "Variant behavior, stock, shipping and checkout checks",
      "Prioritized written recommendations",
    ],
  },
  {
    id: "improvements",
    name: "Custom Theme Features & Fixes",
    price: "$350",
    qualifier: "Starting at",
    intro: "Add the functionality your store needs or fix the things that aren't working, without rebuilding everything.",
    features: [
      "Shopify Liquid, CSS and JavaScript theme development",
      "Product-page features, variant-selection fixes, stock messaging and delivery estimates",
      "Layout and navigation improvements",
      "Defined project scope, testing and handoff",
    ],
  },
  {
    id: "build",
    name: "Dropshipping Store Builds",
    price: "$1,250",
    qualifier: "Starting at",
    intro: "Build a supplier-driven Shopify store with a technical foundation you can manage confidently.",
    features: [
      "Shopify theme, homepage and storefront setup",
      "Up to 10 products and 5 collections",
      "Navigation, essential pages and supplier shipping setup",
      "Checkout testing and handoff",
    ],
  },
] as const;

export type ServiceName = (typeof services)[number]["name"];
