# AL QURAN — القرآن الكريم

A complete Holy Quran web app: all 114 Surahs, 30 Parahs and 6,236 Ayahs,
with Arabic text, English / Hindi / Urdu translations, audio recitation by
8 Qaris, search, bookmarks, reading progress, auto-scroll and a Listening
mode that checks your recitation.

This is a plain static site. There is no build step and no dependencies.

## Deploy

### 1. Put it on GitHub
- Create a new repository on GitHub (any name, e.g. `al-quran`).
- Upload all the files in this folder to the repository
  (drag-and-drop on github.com, or `git push` from your computer).
- Make sure `index.html` is at the root of the repository.

### 2. Connect it in Vercel
- Go to https://vercel.com → **Add New → Project** → **Import** the GitHub repository.
- Framework Preset: **Other**. Build Command: leave empty. Output Directory: leave empty.
- Click **Deploy**.

### 3. Done
Vercel gives you a live link (e.g. `https://al-quran.vercel.app`).
Every time you push a change to GitHub, Vercel redeploys automatically.

## Test it locally

```bash
python3 -m http.server 8000
```
Then open http://localhost:8000 in your browser.

## Notes
- The app needs internet at runtime for Qari audio, the Google Fonts,
  and speech recognition (Listening mode).
- The Quran text itself (`assets/quran.json`) is bundled, so the text,
  search and navigation work from the deployed files.
