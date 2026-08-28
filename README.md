# 30 Seconds — Life Profile V2

Interactive US/UK-oriented self-reflection quiz.

## What changed in V2

- 8 hidden dimensions instead of simple A/B/C/D counting.
- 5 profiles.
- Separate "biggest advantage" and "possible blind spot".
- Contradiction detection.
- Partial result before the unlock step.
- LocalStorage saves the result locally.
- 30-second total timer.
- Responsive design.
- No backend required.
- Double-tap/double-click protection on answer buttons (prevents a single tap from accidentally counting as two answers on mobile).
- localStorage write wrapped in try/catch so private/incognito browsing never breaks the flow.
- Result profile passed as `?subid=` on the locker URL for conversion tracking by profile.

## Content locker

The locker URL is already set in `script.js`:

```js
const CONTENT_LOCKER_URL="https://appsave.store/cl/i/1xjllx";
```

The button **REVEAL MY COMPLETE PROFILE** redirects there, and automatically
appends `?subid=<profile>` (e.g. `?subid=builder`) so you can see inside your
locker/network dashboard which profile converts best. If you ever swap in a
different locker link, just replace the value of `CONTENT_LOCKER_URL`.

## GitHub Pages

Upload `index.html`, `style.css`, and `script.js` to a GitHub repository.

Then:
**Settings → Pages → Deploy from a branch → main → / (root)**.

## Important

This is an entertainment/self-reflection experience. Do not advertise it as a clinically validated psychological test or as a guaranteed predictor of wealth, success, or future behavior.
