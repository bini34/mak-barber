# MAK Barber Shop — Website

Awwwards-tier Next.js 14 website for **MAK Barber Shop**. Light, warm, premium design with a 3D animated barber pole (Three.js), GSAP scroll-story animations, Lenis smooth scrolling, and a 4-step WhatsApp booking flow.

---

## Quick Start

```bash
cd mak-barber
npm install
npm run dev     # → http://localhost:3000
```

Production:
```bash
npm run build
npm run start
```

---

## Swap In Real Content

All placeholder values are marked with `// TODO:` in the source. Here's the full checklist:

### 1. Shop Info & WhatsApp Number → `lib/data.ts`

```ts
export const SHOP_INFO = {
  phone:   "+12125551234",         // ← Real WhatsApp number (country code + digits only)
  address: "123 Main St, ...",     // ← Real address
  mapEmbedSrc: "https://...",      // ← Google Maps embed src (Share → Embed a map → copy src=)
  socials: {
    instagram: "https://instagram.com/YOUR_HANDLE",
    tiktok:    "https://tiktok.com/@YOUR_HANDLE",
    whatsapp:  "https://wa.me/YOUR_NUMBER",
  },
};
```

### 2. Barber Profiles → `lib/data.ts`

Update `BARBERS` array. Drop photos into `public/images/barbers/` (600×600 min, square):

```ts
photo: "/images/barbers/marcus.jpg",
```

`specialtyIds` controls which services each barber appears for in the booking step.

### 3. Services & Pricing → `lib/data.ts`

Update `HAIRCUTS` array with real service names, prices, durations, descriptions, and images:

```ts
image: "/images/services/classic-cut.jpg",   // drop in public/images/services/
```

### 4. Gallery Photos → `lib/data.ts`

Update `GALLERY_IMAGES` with real work photos from `public/images/gallery/`. Aim for 8–12 photos, mixed portrait/landscape.

### 5. TikTok Video IDs → `lib/data.ts`

Find the video ID in the TikTok URL: `tiktok.com/@username/video/XXXXXXXXXXXXXXXXXX`

```ts
export const TIKTOK_VIDEOS = [
  { id: "7123456789012345678", username: "makbarbershop" },
];
```

Remove the placeholder note paragraph inside `TikTokFeed.tsx` once real IDs are in.

### 6. About Photo

In `components/About.tsx`, replace:
```tsx
src="https://placehold.co/800x1000/..."
```
with:
```tsx
src="/images/shop-interior.jpg"
```

### 7. Reviews → `lib/data.ts`

Update the `REVIEWS` array with real client names and quotes.

---

## Colours

| Token | Hex | Usage |
|---|---|---|
| `cream` | `#F7F3EC` | Page background |
| `beige` | `#EDE8DC` | Alternate section bg |
| `charcoal` | `#1A1A1A` | Text & dark elements |
| `gold` | `#C9A14A` | Primary accent |
| `mak-red` | `#B0231F` | Accent pop |
| `warm-gray` | `#8A8275` | Body text |

All defined in `tailwind.config.ts` and `app/globals.css (:root)`.

---

## Typography

Loaded via `next/font/google` in `app/layout.tsx`:

- **Display** — Bebas Neue (`--font-bebas`) — headlines
- **Serif** — Playfair Display (`--font-playfair`) — taglines / italic accents
- **Sans** — Inter (`--font-inter`) — body, buttons, labels

To swap fonts: update the import in `layout.tsx` and the variable names in `tailwind.config.ts`.

---

## Hiding Sections

Each section is independently imported in `app/page.tsx`. Comment out what you don't need:
```tsx
{/* <TikTokFeed /> */}
```

---

## Deploy

### Vercel (recommended)
```bash
npx vercel
```
Zero config required.

### Self-hosted
```bash
npm run build && npm run start
```

---

## Project Structure

```
mak-barber/
├── app/
│   ├── globals.css            ← Styles, grain texture, cursor, buttons
│   ├── layout.tsx             ← Fonts, metadata
│   └── page.tsx               ← Root page — assembles sections + Lenis init
│
├── components/
│   ├── Preloader.tsx          ← Animated preloader (logo swipe → reveal)
│   ├── CustomCursor.tsx       ← Custom cursor with contextual labels
│   ├── StickyBookButton.tsx   ← Floating "Book Now" button
│   ├── Hero.tsx               ← Full-screen hero (3D pole + GSAP entrance)
│   ├── About.tsx              ← Split layout + scroll parallax + counters
│   ├── Team.tsx               ← Barber cards with 3D tilt hover
│   ├── Gallery.tsx            ← Horizontal scroll gallery + lightbox
│   ├── TikTokFeed.tsx         ← TikTok video grid
│   ├── Reviews.tsx            ← Auto-advancing testimonial carousel
│   ├── LocationMap.tsx        ← Google Maps + hours + CTA
│   ├── Appointment.tsx        ← 4-step booking → WhatsApp deep-link
│   ├── Footer.tsx             ← Links, hours, socials
│   └── three/
│       └── BarberPoleScene.tsx ← Three.js R3F barber pole (lazy-loaded)
│
├── lib/
│   ├── gsap.ts                ← GSAP plugin registration + Lenis setup
│   └── data.ts                ← ALL placeholder content lives here
│
└── public/
    └── images/                ← Drop real photos here (see above)
```

---

## Tech Stack

| Library | Version | Purpose |
|---|---|---|
| Next.js | 14 | App Router, image optimization |
| React | 18 | UI |
| GSAP | 3 | Scroll animations, text reveals, counters |
| Lenis | 1 | Smooth scrolling synced with GSAP |
| Three.js | 0.185 | 3D barber pole |
| @react-three/fiber | 9 | React → Three.js renderer |
| @react-three/drei | 10 | PresentationControls, Float, Environment |
| Tailwind CSS | 3 | Styling |
