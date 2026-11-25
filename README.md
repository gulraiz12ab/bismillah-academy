# Bismillah Academy website

Website of Bismillah Educational Complex, Chak No. 223 J/B, Tehsil Bhowana, District Chiniot.

Built with Next.js (App Router) and TypeScript. No database or API keys are needed.

## Run on your computer

```bash
npm install
npm run dev
```

Open http://localhost:3000

Production check:

```bash
npm run build
npm start
```

## Pages

| Address | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/school` | School system |
| `/academy` | Board academy |
| `/test-series` | Test series |
| `/forces-coaching` | Pak Forces coaching |
| `/study-material` | Study material requests |
| `/admissions` | Enquiry form (opens WhatsApp) |
| `/contact` | Contact and map link |
| `/e-sheet` | E-Sheet Maker for institutions |

## Changing information

Phone, email, address, director name, classes, subjects and study material are all in
[`lib/site.ts`](lib/site.ts). Page text is inside each folder in `app/`.

Colours are defined at the top of [`app/globals.css`](app/globals.css) and come from the
official emblem (`public/brand/logo.png`): black, yellow `#fbc604` and crimson `#a01242`.

## Photos

Photo slots are listed in [`lib/images.ts`](lib/images.ts). Save an image in `public/images/`
with the matching name and it replaces the placeholder. Prompts for every image are in
[`IMAGE-PROMPTS.md`](IMAGE-PROMPTS.md). In `npm run dev` each placeholder shows the file name it
is waiting for.

## E-Sheet Maker

`/e-sheet` lets any school or academy make a practice answer book in the board E-Sheet
pattern with its own name and logo. The PDF is built on the server by
[`app/api/e-sheet/route.ts`](app/api/e-sheet/route.ts) using
[`lib/esheet/generate.ts`](lib/esheet/generate.ts). Nothing is stored.

- OMR bubbles use the font `lib/esheet/assets/omr-bubbles.ttf` (123Testing). Its embedding
  permission allows it inside PDFs. It stays on the server and is not published as a web font.
- Fixed Urdu text is pre-rendered artwork in `lib/esheet/assets/urdu/`. Urdu typed by users
  (institute name, address) is drawn in the browser, because PDF libraries cannot join Urdu letters.
- Options (MCQs, short and long questions) and their limits are in
  [`lib/esheet/options.ts`](lib/esheet/options.ts).
- Output is PDF only, so circles and lines print in exactly the right place on every printer.

## Deploy on Vercel

1. Sign in at vercel.com with GitHub.
2. Choose **Add New, Project** and import this repository.
3. Press **Deploy**. `vercel.json` already tells Vercel this is a Next.js project.

## Details to confirm with the academy

The first version was prepared from publicly available information. Please verify:

- School classes offered (shown as Play Group to Matric) and the focus of each level
- Subjects listed for each class, and the board
- Admission documents and the admission steps
- Teaching and test-taking method described on the Academy, School and Test Series pages
- Forces coaching subjects and the classes accepted
- Director's name and title
- Phone numbers (0300-7980055, 0317-9880055), which one has WhatsApp, and email
- The Facebook group member count shown on the home and About pages
- The "3,500+ institutions" figure, taken from the 2025-26 test series cover page
