# MindMe! — website

Single static page (HTML/CSS/JS, no build step) for **mindme.me**, hosted free on **GitHub Pages**. Replaces the old six-page Squarespace site.

- Trilingual **EN / DE / IT** toggle (one language at a time). First visit opens in the browser's language if it is DE or IT, otherwise EN; the visitor's choice is remembered.
- Sections: Hero → About ("Customisable: make it yours" — colour-change loop beside the *capabilities*, pre-order button) → **Beta** → Concept (labelled device render on a dark stage, then 2 videos) → Team → Contact.
- Responsive, keyboard-accessible, honours `prefers-reduced-motion` (looping videos stay on their poster).
- **No third-party requests:** fonts are self-hosted (`assets/fonts`, SIL OFL licences included), so no visitor data goes to Google Fonts (GDPR).

```
index.html
assets/
  css/styles.css        ← design tokens + components
  js/i18n.js            ← EN/DE/IT dictionaries
  js/main.js            ← language switch, scroll-spy, reveals, form, videos, caption colour sync
  fonts/                ← Space Grotesk · IBM Plex Sans · Press Start 2P (woff2, latin)
  img/  · video/        ← web-optimised assets (WebP + PNG fallback)
```

The working originals live in `MindMeWebsite_assets/` (git-ignored). To re-optimise, re-run the `sips`/`cwebp`/`ffmpeg` pipeline used to populate `assets/`.

---

## Run locally

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```

(Open via a server, not `file://`, so fonts and `fetch` behave.)

---

## ⚠ Still needed before launch (placeholders are in the code, clearly marked)

Search the source for these tokens:

| What | Where | Token to replace |
|------|-------|------------------|
| **Impressum & privacy policy** (legal — Antonino/DPZ; needed now that the page recruits via a Google Form) | `index.html` footer | placeholder `#` links |

**Beta section: recruiting (Hundestudie Göttingen).** Shows the study flyer and a "Sign up in 2 minutes" button; both link to the Google Form. The flyer is an **HTML rebuild of `Hundestudie.pdf`** (same fonts, positions measured from the PDF, all sizes in poster points via `--u` in the "FLYER" block of `styles.css`), so it switches language with the site: texts are the `flyer.*` keys in `i18n.js` (`<span class="pi">ı</span>` = an i with a paw as its dot). Images: `flyer-lola`, `flyer-device`, and the QR code as `flyer-qr.svg` (rebuilt from the PDF, decodes to the form). If the form changes, update **both** `href`s in `#beta` **and** regenerate `flyer-qr.svg`. The old email waitlist is gone.

**Founder photos:** re-cropped so the face is centred in the circle (eyes ~47–49 % height, full hair/beard and collar inside). The source files were already tight crops, so a little blurred background was added on the left and a thin strip of soft fabric at the bottom; with the uncropped originals this could be redone without any filling.

**Pre-order:** the "Pre-order" button (centred below the animation and capabilities; colour follows the casing; the line underneath says it is a sign-up for one email when pre-orders start) under the colour animation opens a separate Google Form (email + consent checkbox; responses in its linked Sheet). Mention it in the privacy policy once that exists.

**Hero:** primary button goes to the beta study (`#beta`), secondary to the concept videos. Share card (`og:*`, canonical) points to `https://mindme.me/`.

**Colour-change loop:** `assets/video/color-cycle.mp4` (720×720, ~6.5 MB, from `mindme_color_cycle_bg.mp4`). Muted, loads only when scrolled to, plays while on screen and pauses off screen (`data-inview-autoplay` in `main.js`); with reduced motion it stays on `color-cycle-poster.webp` with controls. The caption's "make it yours" takes the casing colour frame by frame: `COLOR_CYCLE` in `main.js` replays the timeline of `make_color_cycle_bg.py` (13 colours, 21-frame hold, 54-frame smootherstep fade, 30 fps) against the video clock. **If the animation is re-rendered with other colours, order or timing, update `COLOR_CYCLE` to match.**

**Concept videos — done:** two self-hosted players side by side (stacked on mobile); starting one pauses the other.
- `assets/video/concept.mp4`: Felix explains the idea (720p, ~14 MB, re-encoded from the 122 MB source), poster `concept-poster.webp`.
- `assets/video/beta-test.mp4`: the 2026 beta test (720p, ~17 MB, re-encoded from `MindMe_Investor_Video_2026_v9.mp4`), poster `beta-test-poster.webp`.

**Contact:** the form currently emails the founders (`acalapai@dpz.eu`, `fschneider@dpz.eu`) via the visitor's mail app — no third-party service needed. To route it through Formspree/Web3Forms/Basin instead (hides the addresses, no mail-client needed), set `data-endpoint` on the `#contact-form` to the service URL.

> **i18n note:** all copy is translated in `i18n.js` (EN, DE, IT). DE/IT were written for review — Antonino (native IT) should check the Italian, especially the flyer.

---

## Deploy to GitHub Pages

1. Create a GitHub repo (e.g. `mindme-website`) and push this folder to `main`.
2. **Settings → Pages →** Source: *Deploy from a branch* · Branch: `main` · Folder: `/ (root)` → Save.
3. Site goes live at `https://<user>.github.io/<repo>/`. **Every push to `main` redeploys.**
4. Verify everything on that `github.io` URL **before** touching DNS.

## Custom domain `mindme.me` (do this only after the github.io site checks out)

The domain is registered at **Squarespace**. Switch DNS there:

1. Add a `CNAME` file to the repo root containing exactly:
   ```
   mindme.me
   ```
   and set the same domain under **Settings → Pages → Custom domain**.
2. At the Squarespace DNS panel, point the apex `mindme.me` at GitHub Pages:
   ```
   A     @   185.199.108.153
   A     @   185.199.109.153
   A     @   185.199.110.153
   A     @   185.199.111.153
   CNAME www <user>.github.io
   ```
   (Confirm the current GitHub Pages IPs in GitHub's docs at cutover time.)
3. Enable **Enforce HTTPS** in Pages once the cert provisions.
4. **Only after** `https://mindme.me` serves this site, cancel the Squarespace **website subscription**.

> **Do not let the domain *registration* lapse** when cancelling the website plan — they are billed separately. If the company mailbox is set up around the same time, add its email DNS records (MX/SPF/DKIM) in the same DNS sitting — keep website and email records separate and both present.
