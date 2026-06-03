# Aurum Surface Studio

Premium frontend-only website for a Tiles, Sanitaryware and Modular Kitchen business.

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Shadcn/UI-style local primitives
- Lucide Icons
- Swiper.js
- Frontend-only WhatsApp enquiry flow

## Pages

- Home landing page
- Products listing with frontend filters and search
- Product details with gallery, specs, related products and WhatsApp enquiry
- Retailer B2B ordering page with bulk enquiry cart
- About page
- Contact page

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run start
```

## Vercel Deployment

This project is Vercel-ready. Import the repository or folder into Vercel and deploy with the default Next.js settings.

No backend, authentication or payment gateway is required. All product, brand, testimonial and category content is local mock data in `data/site.ts`.

## WhatsApp Logic

WhatsApp URLs are generated in `lib/whatsapp.ts`. Update `showroomPhone` in `data/site.ts` to use the real business WhatsApp number.

The retailer order builder creates a message with selected products, quantities, retailer name, phone and location, then opens WhatsApp.
