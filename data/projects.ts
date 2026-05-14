/**
 * Client note: Only "Prayag Galaxy" is confirmed from on-site signage.
 * The other seven project names are placeholders — update `name` and `slug`
 * together when rebranding slugs remain URL-safe (lowercase-hyphenated).
 */
export type Project = {
  slug: string;
  name: string;
  image: string;
  location: string;
  configurations: string[];
  status: "Completed" | "Ongoing" | "Upcoming";
  year: number;
  units: number;
  amenities: string[];
  shortDescription: string;
  highlights: string[];
};

const commonAmenities = [
  "24x7 Security",
  "Power Backup",
  "Premium Lobby",
  "Landscaped Gardens",
];

export const projects: Project[] = [
  {
    slug: "akshdeep-evergreen-residency",
    name: "Akshdeep Evergreen Residency",
    image: "/projects/evergreen-residency.jpg",
    location: "Kharghar Sector 35, Navi Mumbai",
    configurations: ["1 BHK", "2 BHK", "3 BHK"],
    status: "Completed",
    year: 2019,
    units: 220,
    amenities: [
      "Clubhouse",
      "Children's Play Area",
      "Walking Track",
      "Vastu Compliant Layouts",
      ...commonAmenities,
    ],
    shortDescription:
      "A landscaped township podium with twin residential wings framing serene garden courts.",
    highlights: ["Wide decks", "Podium landscaping", "Double-height lobby"],
  },
  {
    slug: "prayag-galaxy",
    name: "Prayag Galaxy",
    image: "/projects/prayag-galaxy.jpg",
    location: "Kharghar Sector 7, Navi Mumbai",
    configurations: ["1 BHK", "2 BHK"],
    status: "Completed",
    year: 2018,
    units: 180,
    amenities: [
      "Rooftop Lounge",
      "Swimming Pool",
      "Fitness Zone",
      "Vastu Compliant Layouts",
      ...commonAmenities,
    ],
    shortDescription:
      "Elevated skyline living minutes from essentials with crisp contemporary lines.",
    highlights: ["Strong rental demand", "Efficient layouts", "High-speed lifts"],
  },
  {
    slug: "heritage-heights-akshdeep",
    name: "Akshdeep Heritage Heights",
    image: "/projects/heritage-heights.jpg",
    location: "Panvel, Navi Mumbai",
    configurations: ["2 BHK", "3 BHK"],
    status: "Ongoing",
    year: 2025,
    units: 140,
    amenities: [
      "Clubhouse",
      "Indoor Games",
      "Co-working Lounge",
      "Vastu Compliant Layouts",
      ...commonAmenities,
    ],
    shortDescription:
      "Classical detailing meets modern balconies for families seeking timeless curb appeal.",
    highlights: ["Corner units", "Cross ventilation", "Private sit-outs"],
  },
  {
    slug: "akshdeep-green-tower",
    name: "Akshdeep Green Tower",
    image: "/projects/green-tower.jpg",
    location: "Taloja, Navi Mumbai",
    configurations: ["1 BHK", "2 BHK"],
    status: "Ongoing",
    year: 2026,
    units: 260,
    amenities: [
      "Sky Garden",
      "Fitness Studio",
      "Parking Stack",
      "Vastu Compliant Layouts",
      ...commonAmenities,
    ],
    shortDescription:
      "A slim vertical tower weaving greenery into each level for quieter city living.",
    highlights: ["Green balconies", "High-speed elevators", "EV-ready parking"],
  },
  {
    slug: "akshdeep-serene-villas",
    name: "Akshdeep Serene Villas",
    image: "/projects/serene-villas.jpg",
    location: "Kalamboli, Navi Mumbai",
    configurations: ["3 BHK", "Duplex Villas"],
    status: "Upcoming",
    year: 2027,
    units: 64,
    amenities: [
      "Private Landscaped Courts",
      "Clubhouse",
      "Tennis Practice Wall",
      "Vastu Compliant Layouts",
      ...commonAmenities,
    ],
    shortDescription:
      "Low-rise boutique villas capped with warm pitched roofs — quiet neighbourhood scale.",
    highlights: ["Garden-facing decks", "Double-height lounge", "Branded fittings"],
  },
  {
    slug: "grand-township-akshdeep",
    name: "Akshdeep Grand Township",
    image: "/projects/hero-aerial.jpg",
    location: "Kamothe, Navi Mumbai",
    configurations: ["1 BHK", "2 BHK", "3 BHK", "Penthouses"],
    status: "Ongoing",
    year: 2026,
    units: 900,
    amenities: [
      "Olympic-length Pool",
      "Sports Arenas",
      "Retail Piazza",
      "Walking Boulevard",
      "Vastu Compliant Layouts",
      ...commonAmenities,
    ],
    shortDescription:
      "A master-planned spread with clubhouse, water features, and wide internal roads.",
    highlights: ["Integrated township", "Club lifestyle", "Future Metro link"],
  },
  {
    slug: "akshdeep-skyline-one",
    name: "Akshdeep Skyline One",
    image: "/projects/skyline-one.jpg",
    location: "Ulwe, Navi Mumbai",
    configurations: ["2 BHK", "3 BHK"],
    status: "Ongoing",
    year: 2026,
    units: 190,
    amenities: [
      "Infinity Lap Pool",
      "Sky Observatory",
      "Fitness Hub",
      "Vastu Compliant Layouts",
      ...commonAmenities,
    ],
    shortDescription:
      "A sculpted glass tower signalling the skyline of Navi Mumbai’s emerging corridors.",
    highlights: ["River-view decks", "High ceilings", "Curated amenities"],
  },
  {
    slug: "urban-nest-akshdeep",
    name: "Akshdeep Urban Nest",
    image: "/projects/urban-nest.jpg",
    location: "New Panvel, Navi Mumbai",
    configurations: ["1 BHK", "2 BHK"],
    status: "Upcoming",
    year: 2027,
    units: 210,
    amenities: [
      "Rooftop Party Deck",
      "Co-working Pods",
      "EV Charging",
      "Vastu Compliant Layouts",
      ...commonAmenities,
    ],
    shortDescription:
      "A crisp white-and-charcoal tower optimised for commuters and compact luxury.",
    highlights: ["Metro connectivity focus", "Balconies in every apartment", "Low maintenance"],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
