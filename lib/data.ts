export interface Haircut {
  id: number;
  name: string;
  price: number;
  duration: string;
  description: string;
  image: string;
}

export interface Barber {
  id: number;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  photo: string;
  instagram: string;
  tiktok: string;
  specialtyIds: number[];
}

export interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
  date: string;
}

// ── Featured services (booking flow) ─────────────────────
export const HAIRCUTS: Haircut[] = [
  {
    id: 1,
    name: "Fade Cut",
    price: 350,
    duration: "45 min",
    description: "Precision fade from skin to length — clean, sharp, and defined.",
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=400&h=300&fit=crop",
  },
  {
    id: 2,
    name: "Custom Cut",
    price: 400,
    duration: "50 min",
    description: "Personalized haircut tailored to your face shape and style.",
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=400&h=300&fit=crop",
  },
  {
    id: 3,
    name: "Beard Trim & Styling",
    price: 250,
    duration: "25 min",
    description: "Shape, line, and define your beard to perfection.",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=400&h=300&fit=crop",
  },
  {
    id: 4,
    name: "Hot Towel Shave",
    price: 450,
    duration: "40 min",
    description: "Traditional straight razor shave with warm towel ritual — the ultimate luxury.",
    image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=400&h=300&fit=crop",
  },
  {
    id: 5,
    name: "Groom Package",
    price: 750,
    duration: "75 min",
    description: "Complete package: precision cut + beard grooming + hot towel shave.",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=400&h=300&fit=crop",
  },
  {
    id: 6,
    name: "Scalp Treatment",
    price: 500,
    duration: "45 min",
    description: "Deep scalp care and conditioning to restore health and shine.",
    image: "https://images.unsplash.com/photo-1534308143481-c55f00be8bd7?q=80&w=400&h=300&fit=crop",
  },
  {
    id: 7,
    name: "Children's Haircut",
    price: 200,
    duration: "25 min",
    description: "Gentle, fun cuts for young clients in a relaxed environment.",
    image: "https://images.unsplash.com/photo-1516914943479-89db7d9ae7f2?q=80&w=400&h=300&fit=crop",
  },
  {
    id: 8,
    name: "Men's Manicure",
    price: 300,
    duration: "30 min",
    description: "Professional nail care and grooming for polished, refined hands.",
    image: "https://images.unsplash.com/photo-1605406570605-fa628c541601?q=80&w=400&h=300&fit=crop",
  },
];

// ── Full service menu ─────────────────────────────────────
export const SERVICES = [
  "Hair Colouring",
  "Head Shave",
  "Straight Razor Shave",
  "Razor Cut",
  "Buzz Cut",
  "Custom Cut",
  "Military Haircut",
  "Hair Extensions",
  "Children's Haircuts",
  "Scissor Cut",
  "Groom Packages",
  "Hot Towel Shave",
  "Long Haircut",
  "Shampoo & Conditioning",
  "Scalp Treatment",
  "Capillary Hair Treatment",
  "Male Body Hair Removal",
  "Men's Manicures",
  "Waxing",
  "Fade Cut",
  "Beard Conditioning",
  "Beard Maintenance",
  "Hair Shape-Up",
  "Beard Trim",
  "Beard Dyeing",
  "Hair Straightening",
  "Traditional Shave",
  "Curly Hair Styling",
  "Perms",
];

// ── Team roster ──────────────────────────────────────────
export const BARBERS: Barber[] = [
  {
    id: 1,
    name: "Dawit Tesfaye",
    role: "Master Barber",
    specialty: "Fades & Precision Cuts",
    bio: "With over a decade behind the chair, Dawit has perfected the art of precision fades and custom cuts. His reputation for clean lines and consistent results keeps clients coming back.",
    photo: "https://i.pravatar.cc/400?img=11",
    instagram: "@dawit_cuts",
    tiktok: "@dawitcuts",
    specialtyIds: [1, 2, 4, 5],
  },
  {
    id: 2,
    name: "Yonas Bekele",
    role: "Senior Grooming Specialist",
    specialty: "Beard & Shaving",
    bio: "Yonas is a master of the straight razor and traditional shaving arts. His warm chair-side manner and expert beard work deliver a true luxury grooming experience.",
    photo: "https://i.pravatar.cc/400?img=13",
    instagram: "@yonas_grooming",
    tiktok: "@yonasgrooming",
    specialtyIds: [2, 3, 4, 5, 7],
  },
  {
    id: 3,
    name: "Mikael Hailu",
    role: "Spa & Wellness Expert",
    specialty: "Scalp Treatments & Skincare",
    bio: "Mikael brings wellness expertise to every session — from revitalizing scalp treatments to men's manicures. His holistic approach to grooming keeps clients looking and feeling their best.",
    photo: "https://i.pravatar.cc/400?img=17",
    instagram: "@mikael_spa",
    tiktok: "@mikaelspa",
    specialtyIds: [1, 2, 3, 5, 6, 8],
  },
];

// ── Testimonials ─────────────────────────────────────────
export const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Bereket A.",
    rating: 5,
    text: "Best men's salon in Addis Ababa, hands down. The fade was immaculate and the whole experience felt premium from start to finish. Mo Men's is in a league of its own.",
    date: "December 2025",
  },
  {
    id: 2,
    name: "Samuel T.",
    rating: 5,
    text: "The atmosphere alone is worth the visit — modern, masculine, and incredibly relaxing. The beard trim and hot towel shave left me looking and feeling like a new man.",
    date: "November 2025",
  },
  {
    id: 3,
    name: "Natnael G.",
    rating: 5,
    text: "I came in for the scalp treatment and left a convert. The team here genuinely cares about their craft. I won't go anywhere else for grooming now.",
    date: "November 2025",
  },
  {
    id: 4,
    name: "Eyob M.",
    rating: 5,
    text: "Brought my son in for his first real haircut — the team made the whole experience calm and enjoyable. He walked out looking sharp and couldn't stop smiling.",
    date: "October 2025",
  },
  {
    id: 5,
    name: "Henok D.",
    rating: 5,
    text: "Mo Men's Salon & Spa is the only place I trust in Addis. The groom package is phenomenal — cut, beard, hot towel shave all in one. Absolute perfection.",
    date: "October 2025",
  },
];

// ── Gallery images ────────────────────────────────────────
export const GALLERY_IMAGES = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=600&h=800&fit=crop",
    alt: "Hot towel straight razor shave",
    width: 600,
    height: 800,
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&h=600&fit=crop",
    alt: "Precision fade haircut",
    width: 800,
    height: 600,
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=600&h=700&fit=crop",
    alt: "Professional barber at work",
    width: 600,
    height: 700,
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=700&h=900&fit=crop",
    alt: "Beard trim and grooming",
    width: 700,
    height: 900,
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=600&h=600&fit=crop",
    alt: "Luxury barbershop interior",
    width: 600,
    height: 600,
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1516914943479-89db7d9ae7f2?q=80&w=800&h=700&fit=crop",
    alt: "Hair washing and conditioning",
    width: 800,
    height: 700,
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1605406570605-fa628c541601?q=80&w=600&h=800&fit=crop",
    alt: "Men's spa grooming treatment",
    width: 600,
    height: 800,
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1534308143481-c55f00be8bd7?q=80&w=750&h=600&fit=crop",
    alt: "Premium grooming products",
    width: 750,
    height: 600,
  },
];

// ── TikTok video IDs ──────────────────────────────────────
export const TIKTOK_VIDEOS = [
  { id: "7603040595371740434", username: "momens_salon_spa" },
  { id: "7555454843918290188", username: "momens_salon_spa" },
  { id: "7643881074224925960", username: "momens_salon_spa" },
  { id: "7624499549641526535", username: "momens_salon_spa" },
  { id: "7617075675983334664", username: "momens_salon_spa" },
  { id: "7605610220827561234", username: "momens_salon_spa" },
];

// ── Shop info ─────────────────────────────────────────────
export const SHOP_INFO = {
  name: "Mo Men's Salon & Spa",
  phone: "+251921995969",
  address: "Addis Ababa, Ethiopia",
  hours: [
    { day: "Monday – Friday", time: "9:00 AM – 7:00 PM" },
    { day: "Saturday",        time: "8:00 AM – 6:00 PM" },
    { day: "Sunday",          time: "Closed" },
  ],
  mapEmbedSrc:
    "https://maps.google.com/maps?q=8.995747451715827,38.78799885405752&z=17&output=embed",
  socials: {
    instagram: "https://instagram.com/momens_salon_spa",
    tiktok: "https://tiktok.com/@momens_salon_spa",
    whatsapp: "https://wa.me/251921995969",
  },
};

// Booked time slots simulation
export const BOOKED_SLOTS: Record<string, string[]> = {};

export const TIME_SLOTS = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
  "1:00 PM",  "1:30 PM",  "2:00 PM",  "2:30 PM",
  "3:00 PM",  "3:30 PM",  "4:00 PM",  "4:30 PM",
  "5:00 PM",  "5:30 PM",
];
