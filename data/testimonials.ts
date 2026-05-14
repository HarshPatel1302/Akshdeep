export type Testimonial = {
  quote: string;
  name: string;
  locality: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "We closed on Prayag Galaxy in record time—the team honoured every dotted line and the finishing still feels immaculate three years later.",
    name: "Rajesh Sharma",
    locality: "Kharghar · 2 BHK",
  },
  {
    quote:
      "As a first-time buyer I expected chaos. Akshdeep’s site team gave weekly photo updates and the society handover was genuinely celebratory.",
    name: "Priya Iyer",
    locality: "Panvel · 3 BHK",
  },
  {
    quote:
      "The vastu review was not lip service—the architect walked us through sun paths before we froze the plan. That attention is rare.",
    name: "Anand Verma",
    locality: "Taloja · 2 BHK",
  },
  {
    quote:
      "Two generations of our family now live across Akshdeep towers. That continuity says everything about how they stand behind their word.",
    name: "Sneha Patil",
    locality: "Kharghar · Investment portfolio",
  },
];
