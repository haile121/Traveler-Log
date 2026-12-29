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
    image: "/images/janny/paris-eiffel-portrait.jpg",
    imageAlt: "Janny visiting the Eiffel Tower in Paris",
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
    image: "/images/janny/paris-eiffel-back-view.jpg",
    imageAlt: "Janny looking toward the Eiffel Tower in Paris",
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
    image: "/images/janny/poolside-meal.jpg",
    imageAlt: "A meal enjoyed beside a swimming pool",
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
    src: "/images/janny/lisbon-viewpoint.jpg",
    alt: "Janny taking in the rooftops from a Lisbon viewpoint",
    location: "Lisbon, Portugal",
    shape: "tall",
  },
  {
    src: "/images/janny/paris-eiffel-portrait.jpg",
    alt: "Janny with the Eiffel Tower in Paris",
    location: "Paris, France",
    shape: "wide",
  },
  {
    src: "/images/janny/ornate-columns-portrait.jpg",
    alt: "Janny among ornate columns",
    location: "Architecture / Field notes",
    shape: "wide",
  },
  {
    src: "/images/janny/surf-session.jpg",
    alt: "A surf session by the water",
    location: "A day by the water",
    shape: "tall",
  },
  {
    src: "/images/janny/poolside-meal.jpg",
    alt: "A meal beside the pool",
    location: "A table by the road",
    shape: "wide",
  },
  {
    src: "/images/janny/football-trophy-gallery.jpg",
    alt: "Janny visiting a football trophy gallery",
    location: "Football culture",
    shape: "wide",
  },
  {
    src: "/images/janny/creator-cover.jpg",
    alt: "Janny in a travel cover image with people from different places",
    location: "Travel / Creator cover",
    shape: "wide",
  },
  ...[
    "IMG_20261229_012508_708.jpg",
    "IMG_20261229_012815_976.jpg",
    "IMG_20261229_012816_128.jpg",
    "IMG_20261229_012816_337.jpg",
    "IMG_20261229_012816_466.jpg",
    "IMG_20261229_012816_749.jpg",
    "IMG_20261229_012816_913.jpg",
    "IMG_20261229_012939_251.jpg",
    "IMG_20261229_012939_359.jpg",
    "IMG_20261229_013036_926.jpg",
    "IMG_20261229_013037_623.jpg",
    "IMG_20261229_013037_626.jpg",
    "IMG_20261229_013129_695.jpg",
    "IMG_20261229_013445_400.jpg",
    "IMG_20261229_013642_106.jpg",
    "IMG_20261229_013642_465.jpg",
    "IMG_20261229_013642_490.jpg",
    "IMG_20261229_013642_586.jpg",
    "IMG_20261229_013643_053.jpg",
    "IMG_20261229_013741_975.jpg",
    "IMG_20261229_014135_097.jpg",
    "IMG_20261229_014135_208.jpg",
    "IMG_20261229_014203_745.jpg",
    "IMG_20261229_014346_479.jpg",
    "IMG_20261229_014350_987.jpg",
    "IMG_20261229_014442_249.jpg",
    "janny-portrait-city.jpg",
    "lisbon-sunset.jpg",
    "paris-eiffel-back-view.jpg",
    "stadium-visit.jpg",
    "times-square-travel.jpg",
  ].map((file, index) => ({
    src: `/images/janny/${file}`,
    alt: `Travel and lifestyle photograph ${index + 7} from Janny’s archive`,
    location: `Travel memory ${String(index + 7).padStart(2, "0")}`,
    shape: index % 4 === 0 ? "tall" : "wide",
  })),
];

export const creatorVideos = [
  {
    id: "55NFnXgW3gM",
    title: "Inside a four-star hotel in Ethiopia",
    description: "A hotel visit from Janny’s Ethiopia travel videos.",
  },
  {
    id: "AOLeVtqO47Q",
    title: "Apartment hunting in Dubai with Adonai",
    description: "A Dubai apartment search with Adonai.",
  },
  {
    id: "VX46tIUKyS0",
    title: "A Dubai vlog with Adonai",
    description: "A day exploring Dubai with Adonai.",
  },
];

export const creatorStats = [
  {
    value: "80+",
    label: "Countries visited",
    shortLabel: "Countries",
  },
  {
    value: "591K",
    label: "YouTube subscribers",
    shortLabel: "YouTube",
  },
  {
    value: "168K",
    label: "Instagram followers",
    shortLabel: "Instagram",
  },
  {
    value: "487K",
    label: "TikTok followers",
    shortLabel: "TikTok",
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
