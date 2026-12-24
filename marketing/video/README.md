# Chunk marketing videos

Vertical 1080x1920, 18 seconds, drawn with code. No AI-generated art: the beaver
comes from `design/mascot/`.

- `scripts.js`: the words. Add one entry per video; nothing else changes.
- `index.html`: the animation. `render.js` turns it into `out/<name>.mp4`
  (git-ignored). Sound effects are generated; add music when posting.

```bash
node marketing/video/render.js essay
```

Needs Playwright with Chromium, and ffmpeg. Both are in the cloud session.
Fonts are Paytone One and Onest (SIL Open Font License).
