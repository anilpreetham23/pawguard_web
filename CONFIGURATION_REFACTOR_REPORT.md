# PawGuard Public Website — Global Configuration Refactor Report

**Date:** 2026-08-01
**Scope:** Centralize every hardcoded contact / location / business detail into a single configuration, set **India** as the default deployment, preserve the **US** configuration for later switching, and add password visibility toggles to the auth forms.

---

## 1. Files Updated

| File | Change |
|---|---|
| `src/constants/footer.ts` | `contactInfo` (email/phone/address) and `socialLinks` now derived from `siteConfig`. |
| `src/constants/rescue.ts` | `emergencyContacts` (3 numbers) and `rescueHeroContent.emergencyLine` now use `siteConfig.contact.*`. |
| `src/constants/donate.ts` | `currencySymbol` now uses `siteConfig.currency.symbol` (`₹`). |
| `src/app/layout.tsx` | Root metadata (title, description, keywords, URL, locale, openGraph, twitter) sourced from `siteConfig`; locale changed to `en_IN`. |
| `src/app/sitemap.ts` | `siteUrl` sourced from `siteConfig.url`. |
| `src/app/robots.ts` | `siteUrl` sourced from `siteConfig.url`. |
| `src/lib/api/config.ts` | `env.siteUrl` sourced from `siteConfig.url`. |
| `src/components/sections/donate/DonateSuccess.tsx` | Share/`navigator.share` URL sourced from `siteConfig.url`. |
| `src/components/sections/auth/LoginForm.tsx` | Password input replaced with `PasswordInput` (visibility toggle). |
| `src/components/sections/auth/RegisterForm.tsx` | Phone placeholder from config; password input replaced with `PasswordInput`. |
| `src/components/sections/contact/ContactForm.tsx` | Phone placeholder from config. |
| `src/components/sections/community/VolunteerForm.tsx` | Two phone placeholders from config. |
| `src/components/sections/rescue/ReportRescueForm.tsx` | Phone placeholder from config. |
| `src/components/sections/donate/DonationCheckoutForm.tsx` | Phone placeholder from config. |
| `src/data/rescue.ts` | 6 rescue-center addresses + phone numbers converted to India (Hyderabad, Telangana, `+91`). |
| `src/data/donate.ts` | Campaign + partner-NGO locations converted to Indian cities; US delivery/colony copy localized. |
| `src/data/community.ts` | Event, volunteer-opportunity, and community-partner locations converted to Indian cities. |

## 2. Files Added

| File | Purpose |
|---|---|
| `src/config/site.ts` | **Central configuration — India (default).** Single source of truth for brand, URL, region/locale/timezone, currency, business hours, contact numbers/emails, address, map link/coordinates, and social links. |
| `src/config/site.us.ts` | **Preserved United States configuration.** Identical shape to `site.ts` with the original US values, ready to activate without touching components. |
| `src/components/ui/password-input.tsx` | Reusable accessible password input with show/hide toggle (`Eye` / `EyeOff`), `forwardRef`-compatible for `react-hook-form`. |

## 3. Hardcoded Values Removed

- **Footer contact:** `hello@pawguard.org`, `+1 (555) 123-4567`, `123 Pet Lane, San Francisco, CA 94102` → `siteConfig`.
- **Footer social links:** 5 hardcoded URLs → `siteConfig.socials`.
- **Rescue emergency contacts:** `(555) 019-0911` / `-0822` / `-0733` and `rescueHeroContent.emergencyLine` → `siteConfig.contact`.
- **Donation currency:** `currencySymbol = "$"` → `siteConfig.currency.symbol` (`₹`).
- **Site URL:** `https://pawguard.example.com` fallbacks in `layout.tsx`, `sitemap.ts`, `robots.ts`, `lib/api/config.ts`, and `DonateSuccess.tsx` share URLs → `siteConfig.url`.
- **Phone input placeholders** (`+1-555-0100`, `(555) 123-4567` ×4, `+91 98765 43210`) across 5 forms → `siteConfig.contact.phonePlaceholder`.
- **US addresses** in all 6 rescue centers → Indian (Hyderabad, Telangana) addresses.
- **US phone numbers** in all 6 rescue centers → `+91` format.
- **US campaign / partner locations** in `data/donate.ts` (San Francisco, Los Angeles, Austin, Seattle, New York, Chicago, Denver, Portland) → Indian cities.
- **US event / volunteer / partner locations** in `data/community.ts` (Austin, San Francisco, Los Angeles, Seattle, Chicago, San Antonio, Houston) → Indian cities.
- **US locale** `en_US` in root metadata → `en_IN` (India).
- **US-flavored copy** in `data/donate.ts` (“3,000 pounds”, “Brooklyn and Queens”) → kg / Bandra & Andheri.

## 4. India Configuration Added

Included in `src/config/site.ts` (default):

- **Country:** India · **State:** Telangana · **City:** Hyderabad
- **Currency:** INR (`₹`) · **Timezone:** `Asia/Kolkata` · **Locale:** `en_IN`
- **Postal code:** 500081
- **Phone:** `+91 98765 43210` · **Emergency:** `+91 91234 56789` (+ animal control / vet emergency)
- **Business hours:** `Mon–Sat, 9:00 AM – 6:00 PM IST`
- **Google Maps:** HITEC City / Cyber Towers, Hyderabad
- **Emails:** `hello@pawguard.org` / `support@pawguard.org` (existing PawGuard branding)
- **Address:** `Level 4, Cyber Towers, HITEC City, Madhapur, Hyderabad, Telangana 500081, India`

## 5. US Configuration Preserved

`src/config/site.us.ts` keeps the original deployment values (San Francisco address, `+1 (555) 123-4567`, USD `$`, `en_US`, `America/Los_Angeles`, postal 94102, etc.) in the same object shape. Switching regions only requires importing `siteUSConfig` where `siteConfig` is used — no component changes needed.

## 6. Password Visibility Toggle Added

- New `src/components/ui/password-input.tsx` uses `lucide-react` **Eye / EyeOff** icons, an accessible `<button>` (`aria-label` + `aria-pressed`), and renders inside the existing input styling (no UI redesign).
- Wired into **LoginForm** (password field) and **RegisterForm** (password field).
- Uses `forwardRef` so `react-hook-form` `register()` (ref, onChange, onBlur, name) keeps working — validation, submit, and auth logic are unchanged.

## 7. Placeholder Data Removed

- All US phone-number placeholders in forms removed (→ `siteConfig.contact.phonePlaceholder`).
- All US addresses/locations in static data removed (→ Indian equivalents).
- Verified clean project-wide: **no** `placehold.co`, `dummyimage`, `picsum`, `lorem`, or `ipsum` remain.
- Remaining `555` references exist only in the preserved `site.us.ts` (intentional) and SVG path data (not phone numbers).

## 8. Validation Results

| Check | Result |
|---|---|
| `npx tsc --noEmit` | ✅ 0 errors |
| `npx eslint src/` | ✅ 0 errors, 1 pre-existing warning (`LostFoundImage.tsx` `<img>` — deliberate, documented previously) |

## 9. Build Results

`npx next build` → ✅ **Success** (Next.js 16.2.12, Turbopack). All **52 pages** generated; static (○), SSG (●), and dynamic (ƒ) routes intact.

## 10. Remaining Hardcoded Values (intentional — not contact/location placeholders)

| Location | Value | Reason kept |
|---|---|---|
| `src/constants/about.ts` | FAQ “Fees range from $50 to $350…” | Demo editorial copy (adoption-fee FAQ), not contact/location data. |
| `src/constants/lostFound.ts` | Reward options `$100`–`$1,000+` | Demo form option labels, not contact/location data. |
| `src/constants/donate.ts` | CTA copy “$5 or $500” | Demo marketing copy. |
| `src/data/donate.ts` | Campaign `goal`/`raised` amounts | Demo financial figures. |
| `src/data/donate.ts`, `src/data/community.ts` | Generic venue names (“100 Park Avenue”, “45 Elm Street”) | No city/state/country reference; `location` field is now Indian. |
| Lost & Found / Rescue forms | “Street name, neighborhood, park…” | Generic UX placeholder, not a US value. |

These were intentionally left untouched per the instruction to replace only contact/location placeholders, not intentional demo content.

---

Global configuration completed successfully.
Project is ready for Functional QA.
