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

## Changing information

Phone, email, address, director name, classes, subjects and study material are all in
[`lib/site.ts`](lib/site.ts). Page text is inside each folder in `app/`.

Colours are defined at the top of [`app/globals.css`](app/globals.css).

The crest in `components/Crest.tsx` and `app/icon.svg` is a placeholder. Replace both when the
official logo is available.

## Deploy on Vercel

1. Sign in at vercel.com with GitHub.
2. Choose **Add New, Project** and import this repository.
3. Keep the detected **Next.js** settings and press **Deploy**.

## Details to confirm with the academy

The first version was prepared from publicly available information. Please verify:

- School classes offered (shown as Play Group to Matric) and the focus of each level
- Subjects listed for each class, and the board
- Admission documents and the admission steps
- Teaching and test-taking method described on the Academy, School and Test Series pages
- Forces coaching subjects and the classes accepted
- Director's name and title
- Phone, WhatsApp and email
- The Facebook group member count shown on the home and About pages
