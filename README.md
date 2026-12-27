# GDG on Campus – SOIT RGPV | Sponsorship Landing Website

A responsive, modern sponsorship landing website for the **GDG on Campus – SOIT RGPV** Community Orientation Event in Bhopal (`8 January 2027`).

## Tech Stack

- **Next.js** (App Router)
- **React** & **TypeScript**
- **Tailwind CSS**
- **Motion for React** (`framer-motion`)
- **Lucide React**
- **Google Fonts** (`Space Grotesk`, `Inter`)

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Configuration Before Deployment

1. **Event, contact & package details**: Edit [`src/data/sponsorship.ts`](src/data/sponsorship.ts)
   - Update `organizerEmail`, `organizerEmailLabel`, and `contactNumber`
   - Update `SOCIAL_LINKS` with official community URLs
   - Adjust `siteUrl` to match your deployed Vercel domain
2. **Sponsorship Proposal PDF**: Place the official PDF at:
   ```
   public/documents/sponsorship-proposal.pdf
   ```
   All download buttons automatically serve this file.
3. **Chapter Logo**: Replace the placeholder geometric mark in `src/components/BrandMark.tsx` or add official assets inside `public/logos/`.
4. **Open Graph image**: Replace or customize `src/app/opengraph-image.png` if desired.

## Available Scripts

- `npm run dev` — Start local development server
- `npm run build` — Build for production
- `npm run start` — Serve production build
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript type check
