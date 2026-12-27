export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  status: "Live (early access)" | "In development" | "Concept" | "Internal";
  tags: string[];
  link?: string;
}

// Archived portfolio entries, retained for future reference but not rendered.
export const archivedProjects: Project[] = [
  {
    id: "loadmaster-gpt",
    name: "LoadMasterGPT",
    category: "Logistics / Transportation",
    description: "AI-assisted load analysis and planning for underserved expedite drivers with straight trucks, hotshots, or commercial vans. Helps evaluate offers, track RPM, and make smarter route decisions.",
    status: "Live (early access)",
    tags: ["AI", "Logistics", "Data analytics"],
    link: "https://www.loadmastergpt.com/"
  },
  {
    id: "mindful-mixer",
    name: "Freight Flag",
    category: "Logistics / Transportation",
    description: "AI-powered scam detection for freight email workflows. Protects brokers, dispatchers, and carriers from fake MC numbers, identity spoofing, and fraudulent rate confirmations through automated inbox scanning.",
    status: "In development",
    tags: ["AI", "Logistics", "Security"],
    link: "https://freight-flag.lovable.app"
  },
  {
    id: "escrow-watch",
    name: "EscrowWatch",
    category: "Logistics / Transportation",
    description: "Financial transparency tool for lease-operator truck drivers. Tracks escrow deductions, lease progress, and settlement breakdowns to provide clarity, accountability, and dispute-ready reporting.",
    status: "Concept",
    tags: ["AI", "Logistics", "Security"]
  }
];

export const projects: Project[] = [
  {
    id: "importsmith",
    name: "ImportSmith",
    category: "Ecommerce",
    description: "Supplier catalog transformation tool that turns messy vendor CSV files into clean, Shopify-ready import files. Extracts specific categories, preserves image rows, strips bloated columns, applies markup pricing, and exports lean product files that import reliably.",
    status: "Concept",
    tags: ["Ecommerce", "Data Cleanup", "Automation"],
    link: "https://importsmith-forge.lovable.app/"
  }
  // Commented out until concepts are ready:
  // {
  //   id: "commitment-app",
  //   name: "Commitment App",
  //   category: "Habits / Self-Development",
  //   description: "Simple 'days committed' tracker with affirmations and an emergency reset button for staying on track with one key habit.",
  //   status: "Concept",
  //   tags: ["Habits", "Self-development"],
  //   link: "#"
  // },
  // {
  //   id: "ledger-pro",
  //   name: "Ledger Pro",
  //   category: "Finance / Trucking",
  //   description: "Tax deduction and expense dashboard for truckers, turning messy receipts into a clear picture at tax time.",
  //   status: "Concept",
  //   tags: ["Finance", "Trucking"],
  //   link: "#"
  // }
];
