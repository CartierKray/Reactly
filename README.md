# Reactly All Access

De componentenbibliotheek van Reactly, voor developers en designers: https://all-access.reactly.nl

De website voor klanten die hun site laten maken (https://www.reactly.nl) is een eigen project:
[reactly-landingspagina](https://github.com/CartierKray/reactly-landingspagina).

## Wat staat waar

| Onderdeel | Adres | Code |
| --- | --- | --- |
| Startpagina | `/` | `app/page.tsx`, `components/site/home` |
| Bibliotheek | `/componenten`, `/componenten/[slug]` | `lib/bibliotheek.ts`, `components/bibliotheek` |
| Abonnement en inloggen | `/componenten/all-access` | `lib/all-access` |
| Omgeving voor leden | `/account` | `app/account`, `components/account` |
| Intern dashboard | `/dashboard` | `app/dashboard`, `lib/dashboard` |

De oude bureaupagina's (`/diensten`, `/prijzen`, `/offerte`, `/faq`, `/privacybeleid`, `/algemene-voorwaarden`)
staan nog in de code, maar sturen door naar www.reactly.nl (`next.config.mjs`).

## Starten

```bash
npm install
npm run dev
```

## Instellingen (Vercel)

| Naam | Waarvoor |
| --- | --- |
| `RESEND_API_KEY` | Mail versturen: contactformulier, inloglinks en bevestigingen |
| `LEAD_TO_EMAIL` | Waar berichten binnenkomen |
| `DASHBOARD_PASSWORD` | Inloggen op `/dashboard` |
| `STRIPE_SECRET_KEY`, `STRIPE_PRICE_MAAND`, `STRIPE_PRICE_JAAR`, `ALL_ACCESS_SECRET` | Online betalen en de pas voor leden. Zonder deze gaat de knop naar het contactformulier |
| `ANTHROPIC_API_KEY` | De AI-chat. Zonder deze verwijst de chat naar een collega |
| `NEXT_PUBLIC_SITE_URL` | Alleen nodig als het adres verandert |
