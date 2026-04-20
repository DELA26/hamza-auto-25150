# Hamza Auto — Premium Global Car Imports

A modern, high-end website for Hamza Auto, an international automobile import and sales company based in Ghana. The company imports cars from China, Dubai, Canada, and the USA, and is an official distributor of Jetour and Changan vehicles.

## Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS 4 (dark luxury theme with gold accents)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **State:** Zustand

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages & Features

| Route | Description |
|---|---|
| `/` | Homepage — hero, featured cars, how it works, brands, testimonials, CTA |
| `/inventory` | Full inventory with filters (brand, country, condition, price) |
| `/inventory/[id]` | Car detail page with specs, images, payment options |
| `/custom-order` | Custom order request form |
| `/payment` | Secure payment page (Mobile Money, Card, Bank Transfer) |
| `/track-order` | Order tracking with status timeline |
| `/contact` | Contact form, map, WhatsApp, business hours |
| `/admin` | Admin dashboard with stats |
| `/admin/cars` | Manage inventory (add/edit/delete cars) |
| `/admin/orders` | Manage orders and update shipment status |
| `/admin/requests` | View and manage custom order requests |
| `/admin/payments` | Payment tracking and transaction history |

## Key Features

- **Dark luxury theme** with gold/blue accents
- **Currency toggle** (USD/GHS) in navbar
- **Find My Car** smart assistant — recommends cars based on preferences
- **WhatsApp integration** — floating chat button + per-car WhatsApp links
- **Payment system** — Mobile Money, Card, Bank Transfer with deposit option
- **Order tracking** — visual timeline with shipment status
- **Admin panel** — full CRUD for cars, orders, requests, payments
- **Responsive** — mobile-first design
- **Smooth animations** — Framer Motion throughout
- **SEO optimized** — metadata, semantic HTML

## Production Deployment

```bash
npm run build
npm start
```

Deploy to Vercel, Netlify, or any Node.js host.
