export type Feature = {
  title: string;
  description: string;
  icon: "clock" | "shield" | "hammer" | "compass" | "mapPin" | "indianRupee";
};

export const features: Feature[] = [
  {
    title: "On-time possession",
    description: "We track every milestone weekly so we hand over your home on the promised date.",
    icon: "clock",
  },
  {
    title: "MahaRERA registered",
    description: "Every project is registered with MahaRERA, with clear timelines and escrow discipline.",
    icon: "shield",
  },
  {
    title: "Built to last",
    description: "Strong structures, branded fittings, and quality checks at every slab.",
    icon: "hammer",
  },
  {
    title: "Vastu-friendly layouts",
    description: "Floor plans are designed for good light, air, and Vastu balance.",
    icon: "compass",
  },
  {
    title: "Good locations",
    description: "Our projects sit close to schools, markets, and easy daily commute routes.",
    icon: "mapPin",
  },
  {
    title: "Clear pricing",
    description: "Simple cost sheets and allotment letters. No hidden charges, no surprises later.",
    icon: "indianRupee",
  },
];
