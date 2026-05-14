export type Feature = {
  title: string;
  description: string;
  icon: "clock" | "shield" | "hammer" | "compass" | "mapPin" | "indianRupee";
};

export const features: Feature[] = [
  {
    title: "On-Time Possession",
    description:
      "Milestone-linked construction reviews keep handovers disciplined and dependable.",
    icon: "clock",
  },
  {
    title: "MahaRERA Compliant",
    description:
      "Every launch is anchored in transparent timelines and escrow discipline.",
    icon: "shield",
  },
  {
    title: "Premium Construction Quality",
    description:
      "Structural rigour, branded MEP fixtures, and third-party QA at every slab.",
    icon: "hammer",
  },
  {
    title: "Vastu-Compliant Layouts",
    description:
      "Layouts shaped for natural light with guidance from trusted vastu advisors.",
    icon: "compass",
  },
  {
    title: "Prime Locations",
    description:
      "Pins across Kharghar, Panvel, and Navi Mumbai’s growth belts with commuter access.",
    icon: "mapPin",
  },
  {
    title: "Transparent Pricing",
    description:
      "Clear cost sheets, allotment letters, and no surprise add-ons beyond agreed scope.",
    icon: "indianRupee",
  },
];
