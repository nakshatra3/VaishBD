# A Birthday Experience for Vaishnavi

A birthday website for Vaishnavi, made by Mayur, Nakshatra and Prerna.
Built with React, Vite, TypeScript, Tailwind CSS v4, Framer Motion, Lucide icons and Canvas Confetti.
It has no backend and deploys to Vercel as a static site.

**All words, photos and music are set in one file: `src/data/birthdayContent.ts`.**
To personalise the site you only edit that file. You do not need to touch the components.

---

## 1. Running the website locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
cd vaishnavi-birthday
npm install          # first time only
npm run dev          # opens http://localhost:5173
```

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Type-checks the code and builds the final site into `dist/` |
| `npm run preview` | Serves the built `dist/` folder locally so you can check it |

Browsers block sound until a visitor clicks. The music starts when Vaishnavi presses **Open your surprise**.

---

## 2. Replacing the temporary photos

Every image on the site is a temporary placeholder marked **PHOTO PLACEHOLDER**. You'll find them in
`public/assets/photos/placeholders/`.

1. Copy your real photos into **`public/assets/photos/`**. JPG and WebP work best.
   Use simple file names such as `childhood-1.jpg` or `hero.jpg`, with no spaces.
2. Open `src/data/birthdayContent.ts` and find the photo you want to replace. Every placeholder uses the `ph(...)` helper:

   ```ts
   heroPhoto: ph('hero', 'A favourite portrait of Vaishnavi', 'Hero portrait'),
   ```

   Replace it with a normal photo entry:

   ```ts
   heroPhoto: { src: 'assets/photos/hero.jpg', alt: 'Vaishnavi smiling on her birthday' },
   ```

   Leave out the leading `/` in the path. The `alt` is a short description for screen readers.
   Gallery photos can also have a `caption`.

**Recommended sizes.** The site crops each photo to fit its frame, so any photo works. These sizes give the best results:

| Where | Shape | Good size |
| --- | --- | --- |
| Hero, portrait, Mayur, final photo | Portrait 4:5 | 1200 × 1500 px |
| Timeline and sibling group photo | Landscape 3:2 | 1500 × 1000 px |
| Gallery | Any shape | about 1600 px on the long side |
| Wish avatars | Square | 300 × 300 px |

Keep each photo under about 500 KB so the site loads quickly. Exporting at 80% JPG quality is plenty.

**Adding or removing gallery photos.** Each gallery category is a list, so you can add as many photos as you like:

```ts
{ name: 'Travel', photos: [
    { src: 'assets/photos/goa.jpg', alt: 'At the beach in Goa', caption: 'Goa, 2023' },
    { src: 'assets/photos/manali.jpg', alt: 'In the snow', caption: 'Manali' },
]},
```

You can also rename, add or remove whole categories. The filter buttons update on their own.

When every photo has been replaced, you can delete the `placeholders` folder.

---

## 3. Updating the personal messages

Open **`src/data/birthdayContent.ts`**. It is organised in the same order as the website:

| Section in the file | What it controls |
| --- | --- |
| `invitation` | The envelope message and button |
| `reveal` | "Happy Birthday, Vaishnavi!", date and hero photo |
| `meet` | Introduction, her quote, qualities, interests, favourite things, achievements and little things |
| `journey` | Timeline chapters (period, title, summary, longer story and photo) |
| `gallery` | Gallery categories, photos and captions |
| `reasons` | The 12 flip cards (`front` is the prompt, `back` is the reason) |
| `mayur` | Mayur's photo, three moments, letter and short message |
| `siblings` | Sibling photos, memories, funny moments, joint letter and wish |
| `wishes` | Messages from family and friends. Add as many as you like. |
| `finale` | Gift-box message, final photo, signatures and closing line |
| `music` | Soundtrack list and starting volume |

**Placeholders.** Any text in `[square brackets]` is a placeholder. On the site it appears in grey italics with a dashed underline, so missing text is easy to spot.
Replace the whole thing, **including the brackets**:

```ts
// before
{ label: 'Flower', value: '[Her favourite flower]' },
// after
{ label: 'Flower', value: 'Jasmine' },
```

Search the file for `[` to find any placeholders that are left. Keep the quotes around each piece of text.
If your text contains an apostrophe, write it as `\'` (for example `'She\'s the best'`) or wrap the text in double quotes instead.

Every list can grow or shrink. If you remove items, keep the commas between the ones that remain.
The site was designed for exactly **12** flip cards, but it handles any number.

---

## 4. Replacing the soundtrack

The site comes with **"A Day Just for You"**. It is an original instrumental composed and synthesised for this site, so there are no copyright issues.
It uses soft piano, fingerpicked guitar, warm strings and an ambient pad, runs for about 2 min 46 s, and loops.
The script that generated it is `scripts/compose.py`.

To use different music:

1. Put the audio file in **`public/assets/music/`**. MP3 at 128–192 kbps is best.
2. Update `music.tracks` in `birthdayContent.ts`:

   ```ts
   tracks: [
     { title: 'Our Song', note: 'Instrumental', src: 'assets/music/our-song.mp3' },
   ],
   ```

   - **One track** loops forever.
   - **Several tracks** play in order and then start again from the first.
   - Only one track ever plays at a time, because the site uses a single audio player.
3. Change `startVolume` (0 to 1) if you want the music louder or softer.

Use only music you have the right to use, such as your own recordings, royalty-free or properly licensed tracks, or original music.
Commercial songs can get a public site taken down.

---

## 5. Deploying to Vercel

**Option A: with GitHub (recommended)**

1. Create a new repository on GitHub and push this folder to it:
   ```bash
   git init && git add . && git commit -m "Vaishnavi's birthday site"
   git branch -M main
   git remote add origin https://github.com/<you>/vaishnavi-birthday.git
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel detects **Vite** automatically. Keep the defaults: build command `npm run build`, output directory `dist`. Click **Deploy**.
4. Each time you push changes later, for example new photos or messages, Vercel redeploys on its own.

**Option B: with the Vercel CLI**

```bash
npm install -g vercel
vercel          # follow the prompts; accept the detected Vite settings
vercel --prod   # publish the production version
```

You can rename the project or add a custom domain under **Project → Settings → Domains** in Vercel.

---

## Project structure

```
public/
  assets/music/                  soundtrack (a-day-just-for-you.mp3)
  assets/photos/                 ← put real photos here
  assets/photos/placeholders/    temporary placeholder images
src/
  data/birthdayContent.ts        ← ALL editable content
  context/MusicContext.tsx       single audio player (play, pause, mute, volume)
  components/                    Navbar, ScrollProgress, MusicPlayer, Lightbox, Letter, PhotoFrame, …
  sections/                      one file per section, from Invitation to FinalSurprise
  lib/                           confetti presets, asset paths
  index.css                      colours, fonts and shared styles (Tailwind v4 @theme)
scripts/                         generators for the placeholder images and the soundtrack (optional)
```

**Changing colours or fonts.** Edit the `@theme` block at the top of `src/index.css`. The fonts are Cormorant Garamond for headings, Manrope for body text and Caveat for handwritten notes. They load from Google Fonts in `index.html`.

**Accessibility.** All controls work with the keyboard. The photo viewer supports ←/→, Space and Esc. Visitors who have chosen reduced motion get calmer animations and no confetti.
