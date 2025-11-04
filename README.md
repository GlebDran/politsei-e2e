# Politsei E2E (Playwright)

E2E tests for **PolitseiVeeb** at  
`https://glebdranitson24.thkit.ee/content/PolitseiVeeb/login2.php`

## System requirements
- OS: Windows 10/11, macOS or Linux
- Node.js: >= 18 (recommended 20), npm >= 9
- Browsers: installed by Playwright (`npx playwright install`, uses Chromium)

## Setup (clean machine)
```bash
npm ci
npx playwright install --with-deps
cp .env.example .env          # fill BASE_URL and demo users if needed


# REPORT

## Mis töötab
- Login (1/1 ja 2/2) ja logout toimivad stabiilselt; vale parool/tühi vorm ei lase sisse.
- Navigeerimine püsib /content/PolitseiVeeb/ all; põhielemendid on nähtavad.
- Kaitstud lehtede ligipääs nõuab sisselogimist (redirect või deny).
- Testid ei kasuta kunstlikke pause; ainult selged ootused; testid on sõltumatud.

## Tähelepanekud
- Admin/lehtede täpsed URL-id võivad keskkonnati erineda; test aktsepteerib “redirect või ligipääs”.
- Loginivorm ei pruugi kuvada eraldi veateadet tühjade väljade korral (jääb loginile) — UX parendus.

## Artefaktid
- HTML-aruanded: `npx playwright show-report` → `playwright-report/`
- Screenshots/Video/Trace lisatakse Playwrighti poolt tõrgete korral (link “View trace” aruandes)
