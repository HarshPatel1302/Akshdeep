export type Testimonial = {
  quote: string;
  name: string;
  locality: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "We bought our flat at Prayag Galaxy and the team kept every promise. Three years on, the finishing still looks as good as new.",
    name: "Rajesh Sharma",
    locality: "Panvel · 2 BHK",
  },
  {
    quote:
      "As a first-time buyer I was nervous. The site team sent us weekly photos and the handover felt like a small celebration.",
    name: "Priya Iyer",
    locality: "Panvel · 3 BHK",
  },
  {
    quote:
      "The architect actually walked us through the Vastu plan and the light study. That kind of care is rare.",
    name: "Anand Verma",
    locality: "Roadpali · 2 BHK",
  },
  {
    quote:
      "Two generations of my family now live in Akshdeep homes. That speaks for the trust they have built.",
    name: "Sneha Patil",
    locality: "Kalamboli · Family portfolio",
  },
];
