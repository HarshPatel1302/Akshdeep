/**
 * Final project list — owner-confirmed.
 * - 10 Completed deliveries across Panvel, Roadpali, Kalamboli, Vichimbe, Adhai Panvel
 * - 1 named Upcoming redevelopment project: Eternia (Kalamboli)
 * - 2 anonymous Upcoming redevelopment teasers in Panvel (names not yet revealed)
 *
 * Image paths point to the intended final assets under public/projects/;
 * the live UI renders an ImagePlaceholder until enhanced images are dropped in.
 */
export type ProjectStatus = "Completed" | "Ongoing" | "Upcoming";

export type Project = {
  slug: string;
  name: string;
  image: string;
  location: string;
  status: ProjectStatus;
  isRedevelopment?: boolean;
  comingSoon?: boolean;
  configurations?: string[];
  year?: number;
  units?: number;
  amenities?: string[];
  shortDescription?: string;
  highlights?: string[];
};

export const projects: Project[] = [
  {
    slug: "evergreen-residency",
    name: "Evergreen Residency",
    image: "/projects/evergreen-residency.jpg", // TODO: replace with enhanced final asset
    location: "Kalamboli",
    status: "Completed",
    shortDescription:
      "A landscaped residential project in Kalamboli with garden courts and family-first layouts.", // TODO: confirm with client
  },
  {
    slug: "prayag-galaxy",
    name: "Prayag Galaxy",
    image: "/projects/prayag-galaxy.jpg", // TODO: replace with enhanced final asset
    location: "Panvel",
    status: "Completed",
    shortDescription:
      "Modern apartments in Panvel — clean lines, efficient plans, close to daily essentials.", // TODO: confirm with client
  },
  {
    slug: "heritage-heights",
    name: "Heritage Heights",
    image: "/projects/heritage-heights.jpg", // TODO: replace with enhanced final asset
    location: "Roadpali",
    status: "Completed",
    shortDescription:
      "Heritage Heights in Roadpali — classic facade detailing with light-filled apartments.", // TODO: confirm with client
  },
  {
    slug: "green-tower",
    name: "Green Tower",
    image: "/projects/green-tower.jpg", // TODO: replace with enhanced final asset
    location: "Vichimbe",
    status: "Completed",
    shortDescription:
      "A landscaped tower in Vichimbe focused on greenery, light, and easy commuter access.", // TODO: confirm with client
  },
  {
    slug: "serene-villas",
    name: "Serene Villas",
    image: "/projects/serene-villas.jpg", // TODO: replace with enhanced final asset
    location: "Panvel",
    status: "Completed",
    shortDescription:
      "Quiet low-rise villas in Panvel with private courts and a calm neighbourhood scale.", // TODO: confirm with client
  },
  {
    slug: "grand-township",
    name: "Grand Township",
    image: "/projects/hero-aerial.jpg", // TODO: replace with enhanced final asset
    location: "Adhai Panvel",
    status: "Completed",
    shortDescription:
      "A master-planned community in Adhai Panvel with shared amenities and wide internal roads.", // TODO: confirm with client
  },
  {
    slug: "skyline-one",
    name: "Skyline One",
    image: "/projects/skyline-one.jpg", // TODO: replace with enhanced final asset
    location: "Roadpali",
    status: "Completed",
    shortDescription:
      "A tall residential tower in Roadpali with skyline views and high-speed lifts.", // TODO: confirm with client
  },
  {
    slug: "urban-nest",
    name: "Urban Nest",
    image: "/projects/urban-nest.jpg", // TODO: replace with enhanced final asset
    location: "Panvel",
    status: "Completed",
    shortDescription:
      "Compact, well-planned apartments in Panvel designed for commuters and young families.", // TODO: confirm with client
  },
  {
    slug: "the-springs-two",
    name: "The Springs Two",
    image: "/projects/the-springs-two.jpg", // TODO: replace with enhanced final asset
    location: "Roadpali",
    status: "Completed",
    shortDescription:
      "Phase two of The Springs in Roadpali — bright homes with thoughtful family layouts.", // TODO: confirm with client
  },
  {
    slug: "varona-2",
    name: "Varona 2",
    image: "/projects/varona-2.jpg", // TODO: replace with enhanced final asset
    location: "Panvel",
    status: "Completed",
    shortDescription:
      "Varona 2 in Panvel — comfortable family apartments close to daily essentials.", // TODO: confirm with client
  },
  {
    slug: "eternia",
    name: "Eternia",
    image: "/projects/eternia.jpg", // TODO: replace with enhanced final asset
    location: "Kalamboli",
    status: "Upcoming",
    isRedevelopment: true,
    shortDescription:
      "Eternia in Kalamboli is our upcoming redevelopment project. Construction work has already begun.", // TODO: confirm with client
  },
  {
    slug: "upcoming-panvel-1",
    name: "New Launch — Coming Soon",
    image: "/projects/upcoming-panvel-1.jpg", // TODO: replace with enhanced final asset
    location: "Panvel",
    status: "Upcoming",
    isRedevelopment: true,
    comingSoon: true,
    shortDescription:
      "A new redevelopment project in Panvel. The name will be announced soon — stay tuned for updates.",
  },
  {
    slug: "upcoming-panvel-2",
    name: "New Launch — Coming Soon",
    image: "/projects/upcoming-panvel-2.jpg", // TODO: replace with enhanced final asset
    location: "Panvel",
    status: "Upcoming",
    isRedevelopment: true,
    comingSoon: true,
    shortDescription:
      "A new redevelopment project in Panvel. The name will be announced soon — stay tuned for updates.",
  },
];
