# SHE NUG ON MY BEERS — Commissioner's Manual

The permanent home of the Annual Invitational of Competitive Nuggetry.
Static site. No build step. No folders. No server. **$0 forever.**

## Why everything is in one flat pile

On purpose. GitHub's web uploader silently flattens folders when you use
the "choose your files" picker, which is how the photos vanished twice.
So the site has NO folders at all — every file sits at the root. Select
all, upload however you like, nothing can get lost.

## Deploy / replace (GitHub Pages)

1. In your repo: if old `photos` or `assets` folders exist from before,
   open each → the ··· menu at the top right of the file list →
   Delete directory → commit. (They're orphans now; this is just tidying.)
2. Add file → Upload files. Select EVERY file inside this folder
   (Ctrl/Cmd+A) — the picker and drag both work now — and upload.
3. Commit changes. Pages redeploys automatically in a minute or two.
4. Open the site and hard-refresh (Ctrl/Cmd+Shift+R; on a phone, close
   the tab and reopen).

First-time setup, if ever needed again: repo → Settings → Pages →
Deploy from a branch → `main`, `/ (root)` → Save.

## The password

- Default: **nuglife** (the gate hint matches it).
- It's a screen door, not a bank vault — it keeps out coworkers and
  search engines, which is the whole mission.
- **To change it:** open `index.html` in a browser, open the console
  (F12), run `genHash("your new password")`, paste the result into the
  `GATE = "..."` line in `index.html`, and update `hint` in `data.js`.

## The one file you edit every year: `data.js`

1. Fill in champions, time, roster, and any Fallen for the year.
2. Add next year's entry to `years` (copy the newest block).
3. Update `nextEvent` and `houseRecords`.
4. Anything still marked `EDIT ME` shows up **red** on the site.

## Going live on competition day

1. Start an **unlisted** YouTube live stream (free, auto-archives).
2. Paste its video ID into `streamId` in `data.js` and push.
3. The OFF-AIR bars on **THE TAPES** page become the broadcast.
4. Leave the ID afterward (the archive keeps playing) or set it back to "".

## Adding photos

1. Resize to ~1600px long side if you can.
2. Name them with the year so nothing collides: `y3-01.jpg`, `y3-02.jpg`…
3. Upload them to the repo root alongside everything else.
4. List them in that year's `photos` array in `data.js` with captions —
   they render as pinned prints automatically. Short videos: upload the
   `.mp4` and set the year's `video` field (see 2025).

## Succession protocol

1. Add the new Commissioner to `commissioners` in `data.js`.
2. GitHub → Settings → Collaborators → add them (or transfer the repo).
3. Hand over the password, the hint, and the shark's current whereabouts.
4. The new Commissioner reads the Sacred Rules aloud. Wizard voice.

## What's in here

```
index.html       the door (the shark checks passwords)
home.html        the wall: flyer, photos, the aftermath on the floor
rules.html       the Sacred Rules, stapled up
records.html     Hall of Records, House Records, The Fallen, Lineage
year1/year2.html photo walls (rendered from data.js)
tapes.html       the NUGTRON, the archive tape, sign-the-wall
data.js          ← THE FILE YOU EDIT
site.js / style.css   machinery and grime
y1-*.jpg y2-*.jpg nug-tape.mp4   the archives
*.svg *.webp     cutouts, the vectorized shark, the door shark, splat
.nojekyll        keeps GitHub Pages from touching anything
```

Local preview: open `index.html` in a browser — but EXTRACT the zip
first. Opening pages from inside an unextracted zip shows no images.

The shark sees all, attending or otherwise. Good luck, Commissioner.
