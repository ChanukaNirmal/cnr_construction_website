# CNR Construction — Static Website

A modern, responsive frontend for **CNR Construction** (Kegalle, Sri Lanka).
Built as pure static HTML/CSS/JS — **no PHP, no database, no server runtime**.

## Site structure & flow

| Route | Page |
| --- | --- |
| `/` | Home — hero, expertise, featured sectors, why choose us, CTA |
| `/about/` | About Us + 4-step Our Process |
| `/services/` | 9 construction service sectors |
| `/supply-items/` | Supply category directory + core materials overview |
| `/works/` | 10-project gallery with keyboard-accessible lightbox |
| `/contact/` | Contact details + inquiry form |
| `/building/`, `/road/`, `/bridge/`, `/water/`, `/electrical/`, `/landscape/`, `/sports/`, `/solar/`, `/roofing/` | Supply items for each service sector, with quote inquiry links |

Legacy `.php` URLs redirect to their clean static equivalents via `vercel.json`.

## Build locally

Requires Node.js 18+ (no `npm install` needed).

```bash
node site/build.mjs dist
```

Preview locally with any static server, e.g. `npx serve dist`.

## Deploy to Vercel

1. Push this folder to GitHub/GitLab/Bitbucket (or deploy directly with `vercel` CLI).
2. In Vercel, **Add New → Project**, keep the repository root as **Root Directory**, and choose **Other** as the framework preset.
3. `vercel.json` runs `node site/build.mjs dist` and publishes only `dist/`. No environment variables are required.

> **Important — do not use Git LFS for images.** There is intentionally no `.gitattributes` file: all images must be committed as regular Git binaries (~17 MB total). If images show as broken on Vercel, check `https://your-domain/image/logo.jpg`; if it returns a `version https://git-lfs.github.com/spec/v1` text pointer, GitHub is serving LFS pointers instead of image data. Delete `.gitattributes` from the repo, re-commit the real files from `image/`, push, and redeploy. The build script now fails with a clear error if it ever encounters an LFS pointer.

## Contact form email delivery

The contact form posts directly to FormSubmit, which emails every inquiry to
**cnr4cinstructiontechnology@gmail.com** — no backend, no Gmail password, no stored data.

**One-time activation (required):**

1. Open `/contact/` on the deployed domain and submit a test inquiry.
2. Open the activation email from FormSubmit sent to `cnr4cinstructiontechnology@gmail.com` (check Spam/Promotions) and confirm the form.
3. Submit another test inquiry and verify that the formatted message arrives in the Gmail inbox.

After activation, valid submissions redirect back to `/contact/?sent=1` with a confirmation banner. A direct `mailto:` fallback is also shown.

## Source files

- `site/data.mjs` — all site content (extracted from the original PHP website)
- `site/build.mjs` — zero-dependency static page generator
- `site/assets/styles.css` — design system & responsive styles
- `site/assets/main.js` — navigation, scroll reveal, lightbox, form validation
- `image/` — original project & product photography
"# cnr_construction_website" 
