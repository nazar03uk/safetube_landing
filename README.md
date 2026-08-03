# SafeTube Landing Page

Static marketing website for the **SafeTube** Android app (`com.safetube.app`), prepared for publication at [https://safetube.dev](https://safetube.dev) via **GitHub Pages**.

Built with HTML5, CSS3, and vanilla JavaScript — no build step, no npm dependencies, no backend.

---

## Quick start (local)

From the repository root:

```bash
# Python 3
python -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080).

Alternative:

```bash
npx --yes serve .
```

---

## Project structure

```text
/
├── index.html
├── privacy.html
├── terms.html
├── contact.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── manifest.webmanifest
├── CNAME
├── assets/
│   ├── css/styles.css
│   ├── js/
│   │   ├── config.js
│   │   ├── translations.js
│   │   ├── init-lang.js
│   │   └── app.js
│   └── images/
├── tools/generate_images.py
└── README.md
```

---

## Replace logo and screenshots

Source icon: `ico.png` in the repository root (1024×1024 PNG).

Hero screenshot source: `hero-screenshot-source.png` (real app capture).

Regenerate optimized WebP assets:

```bash
python tools/generate_images.py
```

Generated files in `assets/images/`:

| File | Size | Purpose |
|------|------|---------|
| `logo.webp` | 96×96 | Header, hero badge (~2 KB) |
| `favicon.webp` | 48×48 | Browser tab icon (~1 KB) |
| `favicon.png` | 32×32 | Fallback for older browsers |
| `apple-touch-icon.webp` | 180×180 | iOS home screen |
| `app-icon.webp` | 512×512 | Web manifest |
| `hero-screenshot.webp` | 540×1200 | Hero block (from `hero-screenshot-source.png`, ~98 KB) |
| `og-image.webp` | 1200×630 | Social sharing preview |

After replacing `ico.png` or `hero-screenshot-source.png`, rerun the script.

---

## Insert Google Play URL

Edit `assets/js/config.js`:

```javascript
const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.safetube.app";
```

While the placeholder value `GOOGLE_PLAY_URL_PLACEHOLDER` is set, download buttons show **Coming soon on Google Play** / **Незабаром у Google Play** and are disabled.

After updating the URL, also update `SafeTubeReleaseConfig.kt` in the Android project:

```kotlin
const val PRIVACY_POLICY_URL = "https://safetube.dev/privacy.html"
const val TERMS_OF_USE_URL = "https://safetube.dev/terms.html"
```

---

## Verify placeholders before release

| Location | What to verify |
|----------|----------------|
| `assets/js/config.js` | `GOOGLE_PLAY_URL`, `APP_FACTS` permissions and flags |
| `assets/images/*` | Real logo, icon, hero screenshot, OG image |
| `privacy.html` / translations | Privacy Policy matches Data Safety form |
| `terms.html` / translations | Terms reviewed by developer |
| `contact.html` | `safetubeua@gmail.com` works |
| Android `AndroidManifest.xml` | Permissions match site copy |
| Android app | No analytics/ads SDKs unless disclosed |

Legal texts on this site must match actual app behavior before Play Store submission.

---

## Publish on GitHub Pages

1. Create a GitHub repository (for example `safetube-landing`).
2. Push this folder to the `main` branch.
3. In GitHub: **Settings → Pages**
4. Source: **Deploy from a branch**
5. Branch: `main` / folder: `/ (root)`
6. Save and wait for deployment.

GitHub Pages URL will be `https://<username>.github.io/<repo>/` until a custom domain is configured.

---

## Connect safetube.dev

The `CNAME` file already contains:

```text
safetube.dev
```

### DNS records

At your domain registrar (example for apex + www):

| Type | Name | Value |
|------|------|-------|
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |
| `CNAME` | `www` | `<username>.github.io` |

Or use `CNAME` for `safetube.dev` → `<username>.github.io` if your DNS provider supports CNAME flattening at apex.

In GitHub Pages settings, set **Custom domain** to `safetube.dev` and enable **Enforce HTTPS** once DNS propagates.

---

## HTTPS

GitHub Pages provisions a Let's Encrypt certificate automatically after DNS is correct. Allow up to 24 hours for the **Enforce HTTPS** checkbox to become available.

For additional security headers (`Content-Security-Policy`, `Referrer-Policy`, `Permissions-Policy`, `X-Content-Type-Options`), GitHub Pages does **not** expose full header configuration. Options:

- Put **Cloudflare** (or similar CDN) in front of GitHub Pages and add headers there
- Accept GitHub Pages defaults for a simple static site

---

## Language behavior

Automatic detection uses `navigator.languages` with fallback to `navigator.language`:

| Browser language | Site language |
|------------------|---------------|
| `uk`, `uk-UA` | Ukrainian |
| `ru`, `ru-RU`, `ru-UA` | Ukrainian |
| anything else | English |

Manual switcher (`UA | EN`) stores preference in:

```text
localStorage.safetube_language = "uk" | "en"
```

### Test language selection

```javascript
// Force Ukrainian
localStorage.setItem('safetube_language', 'uk'); location.reload();

// Force English
localStorage.setItem('safetube_language', 'en'); location.reload();

// Clear saved preference (auto-detect again)
localStorage.removeItem('safetube_language'); location.reload();
```

Without JavaScript, the site falls back to **English** static HTML text.

---

## Mobile testing

1. Run local server on your machine.
2. Find your LAN IP: `ipconfig` (Windows) or `ifconfig` (macOS/Linux).
3. On phone: open `http://<LAN-IP>:8080`.
4. Test at 320 px width in browser DevTools.
5. Verify hamburger menu, FAQ accordion, language switcher, and tap targets.

---

## Lighthouse audit

1. Open the site in Chrome.
2. DevTools → **Lighthouse**.
3. Run **Mobile** audit for Performance, Accessibility, Best Practices, SEO.

Targets: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+.

---

## Check broken links

```bash
npx --yes linkinator http://localhost:8080 --recurse
```

After deployment:

```bash
npx --yes linkinator https://safetube.dev --recurse
```

---

## Privacy Policy vs Google Play Data Safety

Before Play Console submission, ensure the website Privacy Policy matches the **Data safety** form:

| Topic | SafeTube behavior (verify in app) |
|-------|-------------------------------------|
| Account required | No SafeTube account |
| Analytics SDKs | None in app code |
| Advertising SDKs | None in app code |
| Own backend collection | None |
| WebView / YouTube | User browsing subject to Google/YouTube policies |
| ML Kit Translate | May download models / process search queries via Google |
| RECORD_AUDIO | Voice search at runtime only |
| INTERNET | Required for WebView |
| Local filtering | On-device title/metadata analysis |

Update `assets/js/translations.js` privacy sections if app behavior changes.

---

## Facts you must not invent

Do **not** claim without evidence:

- Official Google/YouTube affiliation
- 100% filter accuracy
- Zero data processing (YouTube + ML Kit still apply)
- User-configurable filter toggles (not in current app)
- Download counts, ratings, reviews, awards
- Analytics/ad behavior different from actual SDK usage

Confirmed from the Android project (`round1_pars_dom`):

- Package: `com.safetube.app`
- Version: `1.0.0`
- minSdk 24, targetSdk 35
- WebView loads `m.youtube.com`
- Local RU filtering (dictionaries + FastText + rules)
- ML Kit Translate for search queries
- Permissions: INTERNET, RECORD_AUDIO
- Support: safetubeua@gmail.com
- No analytics/ads SDKs in codebase

---

## PRE-LAUNCH CHECKLIST

- [ ] Replaced `GOOGLE_PLAY_URL_PLACEHOLDER` with real Play Store URL
- [ ] Added final app icon, logo, and hero screenshot
- [ ] Verified support email `safetubeua@gmail.com`
- [ ] Verified all Android permissions against copy on site
- [ ] Verified actual data collection (WebView, ML Kit, voice search)
- [ ] Verified no undeclared third-party SDKs
- [ ] Privacy Policy matches Google Play Data Safety form
- [ ] Terms reviewed by developer
- [ ] Updated `PRIVACY_POLICY_URL` and `TERMS_OF_USE_URL` in Android app
- [ ] All internal links work
- [ ] HTTPS works on safetube.dev
- [ ] Mobile layout tested (320 px+)
- [ ] Ukrainian localization tested
- [ ] English localization tested
- [ ] `ru-*` browser locales open Ukrainian
- [ ] Other locales open English
- [ ] Manual language choice persists in localStorage
- [ ] Site uses no third-party trackers
- [ ] Custom domain set in Google Play Console
- [ ] Privacy Policy URL added in Google Play Console
- [ ] Same Privacy Policy URL linked from inside the app

---

## License

Website content and code for the SafeTube project. SafeTube is not affiliated with Google LLC or YouTube.
