// TODO: Replace all placeholder content with real data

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
  specialtyIds: number[]; // which haircut IDs this barber offers
}

export interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
  date: string;
}

// ── Haircut menu ─────────────────────────────────────────
export const HAIRCUTS: Haircut[] = [
  {
    id: 1,
    name: "Classic Cut",
    price: 35,
    duration: "30 min",
    description: "Timeless scissor work, perfectly shaped to your face.",
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=400&h=300&fit=crop", 
  },
  {
    id: 2,
    name: "Skin Fade",
    price: 45,
    duration: "45 min",
    description: "Precision taper from skin to length — clean and sharp.",
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=400&h=300&fit=crop",
  },
  {
    id: 3,
    name: "Beard Trim",
    price: 25,
    duration: "20 min",
    description: "Shape, line, and define your beard to perfection.",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=400&h=300&fit=crop",
  },
  {
    id: 4,
    name: "Full Service",
    price: 65,
    duration: "60 min",
    description: "Complete package: cut + beard + hot towel shave.",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=400&h=300&fit=crop",
  },
  {
    id: 5,
    name: "Kids Cut",
    price: 25,
    duration: "20 min",
    description: "Gentle, fun cuts for children under 12.",
    image: "https://images.unsplash.com/photo-1516914943479-89db7d9ae7f2?q=80&w=400&h=300&fit=crop",
  },
  {
    id: 6,
    name: "Hot Razor Shave",
    price: 40,
    duration: "35 min",
    description: "Traditional straight razor shave with hot towel ritual.",
    image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=400&h=300&fit=crop",
  },
];

// ── Barber roster ────────────────────────────────────────
export const BARBERS: Barber[] = [
  {
    id: 1,
    name: "Marcus King",
    role: "Master Barber",
    specialty: "Fades & Tapers",
    bio: "With 12 years behind the chair, Marcus built his reputation on skin-fade artistry. Every taper he delivers is surgeon-precise.",
    photo: "https://i.pravatar.cc/400?img=11", // TODO: real photo
    instagram: "@marcusking_cuts",
    tiktok: "@marcusking",
    specialtyIds: [1, 2, 4, 6],
  },
  {
    id: 2,
    name: "Alex Rivera",
    role: "Senior Barber",
    specialty: "Classic & Kids",
    bio: "Alex brings old-school barbershop energy to every session. Known for his warm chair-side manner and flawless scissor work.",
    photo: "https://i.pravatar.cc/400?img=13", // TODO: real photo
    instagram: "@alexrivera_barber",
    tiktok: "@alexrivera",
    specialtyIds: [1, 3, 4, 5],
  },
  {
    id: 3,
    name: "Jordan Lee",
    role: "Creative Stylist",
    specialty: "Style & Design",
    bio: "Jordan pushes the creative limits — geometric designs, avant-garde fades, and textured cuts that turn heads on the street.",
    photo: "https://i.pravatar.cc/400?img=17", // TODO: real photo
    instagram: "@jordanlee_creates",
    tiktok: "@jordanlee",
    specialtyIds: [1, 2, 3, 4, 5, 6],
  },
];

// ── Testimonials ────────────────────────────────────────
export const REVIEWS: Review[] = [
  {
    id: 1,
    name: "James T.",
    rating: 5,
    text: "Best barbershop in the city, no question. Marcus absolutely nailed my fade. I've been coming here for three years and the consistency is unreal.",
    date: "December 2024",
  },
  {
    id: 2,
    name: "David M.",
    rating: 5,
    text: "The atmosphere alone is worth the visit — warm, premium, and professional. Jordan gave me a shape-up that had people asking who my barber was all week.",
    date: "November 2024",
  },
  {
    id: 3,
    name: "Carlos R.",
    rating: 5,
    text: "Hot towel shave was incredible. It's like a spa for men. I was skeptical but now it's part of my monthly routine. Highly recommend.",
    date: "November 2024",
  },
  {
    id: 4,
    name: "Noah K.",
    rating: 5,
    text: "Brought my 7-year-old in — Alex was patient, funny, and made it a great experience. Kid walked out looking like a little gentleman.",
    date: "October 2024",
  },
  {
    id: 5,
    name: "Ethan P.",
    rating: 5,
    text: "MAK is the only place I trust. These guys don't just cut hair, they craft an experience. Every visit feels like a reset.",
    date: "October 2024",
  },
];

// ── Gallery images ───────────────────────────────────────
// TODO: Replace with real work photos
export const GALLERY_IMAGES = [
  { 
    id: 1, 
    src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=600&h=800&fit=crop", 
    alt: "Fade cut", 
    width: 600, 
    height: 800 
  },
  { 
    id: 2, 
    src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&h=600&fit=crop", 
    alt: "Classic cut", 
    width: 800, 
    height: 600 
  },
  { 
    id: 3, 
    src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=600&h=700&fit=crop", 
    alt: "Taper fade", 
    width: 600, 
    height: 700 
  },
  { 
    id: 4, 
    src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=700&h=900&fit=crop", 
    alt: "Beard trim", 
    width: 700, 
    height: 900 
  },
  { 
    id: 5, 
    src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=600&h=600&fit=crop", 
    alt: "Skin fade", 
    width: 600, 
    height: 600 
  },
  { 
    id: 6, 
    src: "https://images.unsplash.com/photo-1516914943479-89db7d9ae7f2?q=80&w=800&h=700&fit=crop", 
    alt: "Design cut", 
    width: 800, 
    height: 700 
  },
  { 
    id: 7, 
    src: "https://images.unsplash.com/photo-1605406570605-fa628c541601?q=80&w=600&h=800&fit=crop", 
    alt: "Classic shave", 
    width: 600, 
    height: 800 
  },
  { 
    id: 8, 
    src: "https://images.unsplash.com/photo-1534308143481-c55f00be8bd7?q=80&w=750&h=600&fit=crop", 
    alt: "Textured cut", 
    width: 750, 
    height: 600 
  },
];

// ── TikTok video IDs ─────────────────────────────────────
// TODO: Replace with real TikTok video IDs from @makbarbershop
export const TIKTOK_VIDEOS = [
  { id: "7603040595371740434", username: "official_mak_barber" },
  { id: "7555454843918290188", username: "official_mak_barber" },
  { id: "7643881074224925960", username: "official_mak_barber" },
  { id: "7624499549641526535", username: "official_mak_barber" },
  { id: "7617075675983334664", username: "official_mak_barber" },
  { id: "7605610220827561234", username: "official_mak_barber" },
];

// ── Shop info ────────────────────────────────────────────
// TODO: Replace with real shop details
export const SHOP_INFO = {
  name: "MAK Barber Shop",
  phone: "+1234567890", // TODO: real WhatsApp number (e.g. "+12125551234")
  address: "Bole around adeyabeba stadium mmk tower, Adiss Abeba, Ethiopia", // TODO: real address
  hours: [
    { day: "Monday – Friday", time: "9:00 AM – 7:00 PM" },
    { day: "Saturday",        time: "8:00 AM – 6:00 PM" },
    { day: "Sunday",          time: "Closed" },
  ],
  // TODO: Replace with real Google Maps embed src
  mapEmbedSrc:
"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.7516947230236!2d38.78489867501716!3d9.00139449105943!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b859f50593e57%3A0x24e8064dbff91e00!2sMAK%20BARBER%20SHOP!5e0!3m2!1sen!2set!4v1719300000000!5m2!1sen!2set",  socials: {
    instagram: "https://instagram.com/makbarbershop", // TODO: real URL
    tiktok: "https://tiktok.com/@makbarbershop",       // TODO: real URL
    whatsapp: "https://wa.me/1234567890",               // TODO: real number
  },
};

// Booked time slots simulation (for demo — all others are available)
export const BOOKED_SLOTS: Record<string, string[]> = {
  // Format: "YYYY-MM-DD": ["9:00 AM", ...]
};

export const TIME_SLOTS = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
  "1:00 PM",  "1:30 PM",  "2:00 PM",  "2:30 PM",
  "3:00 PM",  "3:30 PM",  "4:00 PM",  "4:30 PM",
  "5:00 PM",  "5:30 PM",
];
