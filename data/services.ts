export type ServiceCategory = {
  title: string;
  eyebrow: string;
  icon: "brow" | "facial" | "colour" | "wax" | "cut" | "lash" | "special";
  items: string[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    title: "Eyebrow / Threading / Waxing",
    eyebrow: "Precision face beauty",
    icon: "brow",
    items: [
      "Eyebrows Threading / Waxing",
      "Upper Lips Threading / Waxing",
      "Forehead Threading / Waxing",
      "Chin Threading / Waxing",
      "Both Side Threading / Waxing",
      "Neck Front / Back Threading / Waxing",
      "Full Face Including Eyebrow Threading / Waxing",
      "Eyebrow Tinting",
      "Eyelash Tinting",
      "Full Face Hot Wax"
    ]
  },
  {
    title: "Facial",
    eyebrow: "Skin care and glow treatments",
    icon: "facial",
    items: [
      "Mini Facial",
      "Deep Exfoliation",
      "Detox Facial with Skin Analysis",
      "Herbal / Fruit Facial",
      "Gold / Pearl Facial",
      "Shahnaz Facial",
      "Skin Polishing",
      "Face Whitening",
      "Back Body Scrubbing",
      "Hydra Facial with Skin Analysis"
    ]
  },
  {
    title: "Hair Colour with Blow Dry",
    eyebrow: "Colour, shine and smooth finish",
    icon: "colour",
    items: [
      "Root Colour",
      "Full Hair Colour",
      "Full Head Highlights",
      "Half Head Highlights",
      "Permanent Straightening",
      "Hair Treatments",
      "Keratin"
    ]
  },
  {
    title: "Waxing",
    eyebrow: "Smooth skin essentials",
    icon: "wax",
    items: [
      "Full Arms",
      "Half Arms",
      "Full Legs",
      "Half Legs",
      "Under Arms",
      "Under Arms Hot Wax",
      "Full Front Belly",
      "Full Bikini",
      "Bikini Line",
      "Full Back",
      "Body Wax: Full Arms, Full Legs and Underarms",
      "Full Body Excluding Bikini",
      "Hot Wax Bikini"
    ]
  },
  {
    title: "Hair Cut",
    eyebrow: "Cuts, blow dry and styling",
    icon: "cut",
    items: [
      "Straight Cut",
      "Simple U Cut",
      "Layer Cut",
      "Feather Cut",
      "Wash, Cut and Blow Dry",
      "Wash and Blow Dry",
      "Fringe Cut",
      "Children's Hair Cut"
    ]
  },
  {
    title: "Eyelash Extension",
    eyebrow: "Natural lift and lash definition",
    icon: "lash",
    items: [
      "Eyelash Extension",
      "Natural Eyelash Extension",
      "Korean Lash Lifting"
    ]
  },
  {
    title: "Special Services",
    eyebrow: "Finishing touches and occasions",
    icon: "special",
    items: [
      "Manicure",
      "Pedicure",
      "Party Make Up",
      "Henna Mehndi Art",
      "Indian Oil Massage - 15 mins"
    ]
  }
];

export const featuredServices = [
  {
    title: "Threading & Waxing",
    description:
      "Fresh, tidy definition for brows, face and body with a gentle salon experience.",
    image:
      "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Facials & Skin Care",
    description:
      "Relaxing facials, polishing and skin analysis treatments for a brighter glow.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Hair Colour & Styling",
    description:
      "Colour, highlights, treatments, cuts and blow dry services for everyday confidence.",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Lashes & Special Occasion Beauty",
    description:
      "Lashes, makeup, manicure, pedicure and finishing touches for special plans.",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80"
  }
];

export const galleryImages = [
  {
    category: "Hair",
    alt: "Salon hair styling station",
    image:
      "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=800&q=80"
  },
  {
    category: "Facial",
    alt: "Facial skin care treatment",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80"
  },
  {
    category: "Waxing",
    alt: "Beauty treatment tools in a salon",
    image:
      "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=800&q=80"
  },
  {
    category: "Lashes",
    alt: "Close up salon lash treatment",
    image:
      "https://images.unsplash.com/photo-1589710751893-f9a6770ad71b?auto=format&fit=crop&w=800&q=80"
  },
  {
    category: "Makeup",
    alt: "Makeup brushes and beauty products",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80"
  }
];
