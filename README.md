# Birthday Surprise Website

An interactive, animated birthday website built with Next.js, React, Tailwind CSS, and Framer Motion.

## Features

- **Interactive Opening Storybook**: A 3D turning-page book (`components/birthday/story-book.tsx`) with manual page navigation (`Open the book`, `Turn page`, `Back`, keyboard arrows, or tapping pages) featuring keepsake photos before entering the main site.
- **Smooth Transitions & Navigation**: Radial rose-gold iris reveal (`components/birthday/birthday-experience.tsx`), scroll-driven chapter dividers (`components/birthday/section-transition.tsx`), and a floating navbar with a sliding active-section indicator (`components/birthday/navigation.tsx`).
- **14-Moment Photo Collection & Lightbox**: Responsive WebP photo grid (`components/birthday/gallery.tsx`, `components/birthday/optimized-picture.tsx`) with 3D pointer tilt, gentle float, shimmer loading placeholders, and a full-screen keyboard-accessible Lightbox.
- **10 Interactive Love Notes**: 3D-flipping keepsake cards (`components/birthday/love-notes.tsx`) with heart/gold bursts and an **Open all notes / Fold all notes** cascade toggle.
- **3D Wax-Sealed Love Letter**: Interactive sealed envelope (`components/birthday/love-letter.tsx`) where breaking the wax seal opens the 3D flap, slides out the letter, and unfolds the full handwritten note.
- **Story Timeline & Reasons**: Chapter-by-chapter memory timeline (`components/birthday/timeline.tsx`) and animated reasons grid (`components/birthday/reasons.tsx`).
- **Final Surprise Gift Box**: Unwrapping the gift box (`components/birthday/final-surprise.tsx`) triggers confetti, a blooming SVG flower bouquet (`components/birthday/flower-bouquet.tsx`), and an interactive **Dudu & Bubu** hug animation (`components/birthday/dudu-bubu.tsx`).
- **Background Music Player**: YouTube IFrame API player (`components/birthday/music-player.tsx`) preconfigured for *Guzarish* that starts automatically on first interaction with Play/Pause controls.

## Tech Stack

- **Framework**: Next.js 16 (App Router) & React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   # or: pnpm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other Scripts

- `npm run build` — Build the production bundle
- `npm run start` — Start the production server

## Customization

Edit personal text, dates, photo metadata, love notes, letter paragraphs, timeline entries, and music settings in [`lib/config.ts`](lib/config.ts).

- Gallery photos live in `public/images/` (`photo-01.jpg`–`photo-14.jpg`), with pre-generated responsive WebP variants in `public/images/optimized/`.
- Opening storybook photos live in `public/images/` (`book-01.jpg`–`book-04.jpg`).
