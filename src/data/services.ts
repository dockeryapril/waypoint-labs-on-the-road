export const services = [
  {
    id: "audit",
    name: "Store Audit",
    price: "$149",
    qualifier: "Fixed price",
    intro: "Already have a store? Know what to improve before investing in changes.",
    features: [
      "Homepage, mobile experience and navigation",
      "Review up to 5 product pages",
      "Trust, shipping and checkout review",
      "Prioritized written recommendations",
    ],
  },
  {
    id: "improvements",
    name: "Store Improvements",
    price: "$350",
    qualifier: "Starting at",
    intro: "Get specific problems fixed without starting your entire store over.",
    features: [
      "Agreed list of storefront improvements",
      "Product page and collection organization",
      "Navigation, layout and customer journey",
      "Up to 4 hours for the starting package",
    ],
  },
  {
    id: "build",
    name: "Shopify Store Build",
    price: "$1,250",
    qualifier: "Starting at",
    intro: "Have products to sell? Launch with a store you can confidently manage.",
    features: [
      "Theme and homepage setup",
      "Up to 10 products and 5 collections",
      "Navigation, essential pages and shipping setup",
      "Checkout testing and handoff",
    ],
  },
] as const;

export type ServiceName = (typeof services)[number]["name"];
