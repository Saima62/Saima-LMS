# Saima Academy: Growth Add-on (Free Quiz, Landing Sections, Teacher Trust Block)

This add-on only ADDS new files. It does not change Supabase, Auth or your database.
It was test-built (Next.js 14 build + an automatic click-through test of every quiz type).

## What is inside
| File | What it does |
|---|---|
| `app/try-free-quiz/page.tsx` | Public free quiz page (no login), with SEO title/description |
| `components/quiz/QuizPlayer.tsx` + `quiz.module.css` | Picture MCQ, picture matching, drag & drop, stars, share buttons |
| `lib/demoQuiz.ts` | 8 demo questions (conjunctions, compound words, prefixes, irregular verbs, clauses) |
| `components/visual/GrammarIcon.tsx` | Colourful SVG icons for the 5 grammar topics |
| `components/visual/ShareButtons.tsx` | WhatsApp, Facebook, Instagram (phone share sheet), Copy link |
| `components/home/HomeExtras.tsx` | Free-quiz band, Why join, Reviews, About Teacher, final button, SEO data |
| `components/home/TeacherFooter.tsx` | Small "About Teacher" block with Upwork/Fiverr links for the footer |
| `lib/siteConfig.ts` | THE ONLY FILE YOU EDIT: links, badges, reviews, texts |
| `app/sitemap.ts`, `app/robots.ts` | Help Google find your pages (skip if you already have them) |

## Step 1: Copy the files
Unzip and copy the folders `app`, `components` and `lib` into your LMS project folder (next to your existing `app`, `components`, `lib`). Choose "merge". If your computer asks to replace a file, stop and tell me which one.

## Step 2: Add sections to the homepage
Open `app/page.tsx`. At the top add:
```tsx
import HomeExtras, { TryFreeQuizButton } from "../components/home/HomeExtras";
```
(If your file is inside a deeper folder, the number of `../` changes. Or use `@/components/home/HomeExtras` if your project already uses `@/`.)

Then put this where you want the new sections (usually after your hero and before the footer):
```tsx
<HomeExtras />
```
And put this inside your hero section, near the main buttons:
```tsx
<TryFreeQuizButton />
```

## Step 3: Footer
Open your footer file and add:
```tsx
import TeacherFooter from "../components/home/TeacherFooter";   // fix the ../ path if needed
...
<TeacherFooter />
```

## Step 4: SEO titles (app/layout.tsx)
Add or merge this in `app/layout.tsx` (if you already have `export const metadata`, merge the lines):
```tsx
export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://saima-lms-8pqx.vercel.app"),
  title: {
    default: "Saima Perveen English Academy | Online English Classes for Kids & Adults",
    template: "%s | Saima Perveen English Academy",
  },
  description:
    "Fun online English classes, picture quizzes, live lessons and certificates for kids and adults. Try a free quiz today.",
  openGraph: {
    siteName: "Saima Perveen English Academy",
    type: "website",
  },
};
```

## Step 5: Check page names
Open `lib/siteConfig.ts` and check `routes` (register, login, courses, about). Change them if your real page addresses are different.

## Step 6: Make sure the free quiz is public
If your project has a `middleware.ts` that sends visitors to /login, add `/try-free-quiz` to the public pages list. After deploying, open `/try-free-quiz` in an incognito window: it must open without login.

## Step 7: Deploy
```
git add .
git commit -m "Add free quiz, landing sections, teacher trust block"
git push
```
Vercel deploys automatically. Test on your phone.

## Step 8: Fill your real details (lib/siteConfig.ts)
1. **Fiverr link:** the link you sent ends with `seller_dashboard`. That is a private page that only you can open. Parents need your PUBLIC profile. The file uses `https://www.fiverr.com/saima62sp`. Open it in incognito to confirm it shows your profile.
2. **Badges:** keep "Verified Teacher" only if it is true (for example an ID-verified badge on Upwork/Fiverr). You can change the words, e.g. "ID Verified on Upwork".
3. **Reviews:** add only real reviews (with the person's permission). The reviews section stays hidden until you add at least one.
4. **Photo:** paste your photo URL in `photoUrl` (or leave empty).

## Using real pictures instead of emojis
In `lib/demoQuiz.ts`, any question/option can use `imageUrl: "/images/sunflower.png"`. Put the image files in your `public/images/` folder. Use your own pictures or free-to-use images (for example from Pixabay or Canva with correct licence).

## Phase 2 (next): pictures inside your real logged-in quizzes
This needs your project zip. I will add an optional `image_url` column to quiz questions (safe SQL with the required grants), image upload in Admin, and the same picture / matching / drag-and-drop question types inside student quizzes.
