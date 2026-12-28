export type Destination = {
  slug: string;
  name: string;
  country: string;
  region: string;
  image: string;
  imageAlt: string;
  note: string;
  number: string;
  description: string;
  highlights: string[];
};

export const destinations: Destination[] = [
  {
    slug: "ethiopia",
    name: "Ethiopia",
    country: "Ethiopia",
    region: "East Africa",
    image:
      "https://images.unsplash.com/photo-1533050487297-09b450131914?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Sunlit stone architecture in the Ethiopian highlands",
    note: "Where every road remembers",
    number: "01",
    description:
      "A journey through highland landscapes, ancient stone, and the everyday warmth of a place that always feels like a beginning.",
    highlights: [
      "Lalibela at first light",
      "Coffee in Addis Ababa",
      "The highland road",
    ],
  },
  {
    slug: "france",
    name: "France",
    country: "France",
    region: "Europe",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Paris rooftops glowing in warm evening light",
    note: "A city made of little moments",
    number: "02",
    description:
      "Taking the long way through old streets, late lunches, and the quiet rituals that make a familiar city feel new.",
    highlights: [
      "A morning in Montmartre",
      "Market-day lunches",
      "Paris after rain",
    ],
  },
  {
    slug: "kenya",
    name: "Kenya",
    country: "Kenya",
    region: "East Africa",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Elephants crossing a vast golden savannah in Kenya",
    note: "A horizon that keeps going",
    number: "03",
    description:
      "Open skies and unhurried mornings, found somewhere between the edge of the road and the edge of the horizon.",
    highlights: [
      "Savannah at sunrise",
      "The coast road",
      "Stories around the fire",
    ],
  },
  {
    slug: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    region: "Middle East",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Dubai skyline rising above the city at dusk",
    note: "Between desert and sky",
    number: "04",
    description:
      "A city of contrasts best understood on foot: from old creek-side lanes to an unexpectedly quiet desert evening.",
    highlights: [
      "Old Dubai by abra",
      "A desert evening",
      "The city before sunrise",
    ],
  },
];

export type Story = {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  body: string[];
  number: string;
};

export const stories: Story[] = [
  {
    slug: "morning-in-lalibela",
    title: "The morning the mountains turned gold",
    category: "Culture & place",
    date: "October 12, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "A quiet mountain landscape at dawn",
    excerpt:
      "In Lalibela, the day begins softly. Stone, prayer and first light make time feel wonderfully different.",
    body: [
      "We left before the town had quite woken. The air carried that highland chill that makes the first cup of coffee feel like a small ceremony.",
      "At the edge of the path, the light arrived slowly, finding the old stone one warm surface at a time. I put the camera down for a while. Some mornings are better remembered without a frame between you and the world.",
      "This is a place that invites you to stay longer than you planned. To listen, to walk without a map, and to let the day find its own rhythm.",
    ],
    number: "01",
  },
  {
    slug: "the-long-way-through-paris",
    title: "Taking the long way through Paris",
    category: "City notes",
    date: "September 04, 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Paris street framed by classic architecture",
    excerpt:
      "A pocket notebook, a bakery window and no particular plan. The best kind of city day.",
    body: [
      "Somewhere between the first coffee and the second wrong turn, Paris stopped being a list of landmarks and became a collection of small encounters.",
      "A bookshop with a bell on the door. A narrow street where the afternoon sun only reaches one balcony. A table by the window and nowhere else to be.",
    ],
    number: "02",
  },
  {
    slug: "a-table-by-the-road",
    title: "A table by the road, a story in every cup",
    category: "Food & feeling",
    date: "August 18, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1300&q=85",
    imageAlt: "A table set with a colorful shared meal",
    excerpt:
      "The meals I remember most were never on an itinerary. They began with an invitation to sit.",
    body: [
      "Travel has a way of bringing you to the table. Not the one you booked weeks ago, but the one someone pulled a chair up to and made room for.",
      "The conversation moved between languages, hands and laughter. A cup passed across the table became a welcome, and a recipe became a story.",
    ],
    number: "03",
  },
];

export const portfolioImages = [
  {
    src: "https://images.unsplash.com/photo-1533050487297-09b450131914?auto=format&fit=crop&w=1200&q=85",
    alt: "Sun-warmed highland architecture",
    location: "Lalibela, Ethiopia",
    shape: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1400&q=85",
    alt: "Mountain ridges at first light",
    location: "Ethiopian Highlands",
    shape: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=85",
    alt: "Paris rooftops at dusk",
    location: "Paris, France",
    shape: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=85",
    alt: "Elephants on the savannah",
    location: "Kenya",
    shape: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=85",
    alt: "Dubai skyline in the last light",
    location: "Dubai, UAE",
    shape: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=85",
    alt: "Mountain lake beneath a wide sky",
    location: "On the road",
    shape: "wide",
  },
];

export const recommendations = [
  {
    title: "The everyday carry",
    category: "Travel essentials",
    description: "A small, considered kit for long days out and early starts.",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1100&q=85",
  },
  {
    title: "A camera for the in-between",
    category: "Photography",
    description:
      "A lightweight camera setup for the moments between destinations.",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1100&q=85",
  },
  {
    title: "Pack light, stay longer",
    category: "Luggage",
    description:
      "The kind of bag that makes one more train feel like a good idea.",
    image:
      "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=1100&q=85",
  },
];
