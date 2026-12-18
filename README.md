# Landas

A travel-memory app told as a story. Users journey through the Philippines in three chapters (Luzon, Visayas, Mindanao) and pin personal memories to real places using official PSGC data.

## Features

- Register, log in and log out (Laravel starter kit auth)
- Create, edit and delete your own memories (title, note, visit date, region, province, city)
- Each user can only see and change their own memories
- Location picker powered by the PSGC API
- Journey page with three chapters, per-chapter memory counts, and lazy-loaded provinces/cities per region
- Warning when a saved place no longer exists in PSGC

## Tech stack

- Backend: PHP 8.3+, Laravel 13, PostgreSQL
- Frontend: React 19, TypeScript, Inertia.js, Tailwind CSS 4, framer-motion, Vite
- Tests: Pest

## Setup

1. Clone and install:

       git clone https://github.com/axljaynemonteroso17-sys/narrative-app.git
       cd narrative-app
       composer install
       npm install

2. Create your environment file and app key:

       cp .env.example .env
       php artisan key:generate

3. Create a PostgreSQL database named `narrative_app`, then set `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME` and `DB_PASSWORD` in `.env`.

4. Build the tables and demo data:

       php artisan migrate:fresh --seed

5. Run the app:

       composer run dev

   Open http://localhost:8000 and log in with `test@example.com` / `password`.

## Tests

    php artisan test

## PSGC data, caching and offline fallback

- Data comes from the PSGC API (psgc.gitlab.io).
- Responses are cached for 24 hours, because PSGC is revised only about quarterly, so daily freshness is plenty and it cuts repeat API calls.
- If the API fails, the app uses the last cached copy, then the bundled JSON in `database/psgc`.
- Regenerate the bundled files (needs internet) with `php artisan psgc:bundle`. Barangays are not bundled.
- Why PSGC suits a story: its hierarchy (island group, region, province, city) mirrors a journey from big to small.

## Team

| Member | Role |
| ------ | ---- |
| Joem S. Mendez | Technical Lead (Frontend), Documentation and Styling Lead |
| Ax'l Jayne Monteroso | Technical Lead (Backend), Project Lead, Quality Assurance Lead |
## Credits and disclosure

- Laravel React starter kit
- PSGC API (Philippine Standard Geographic Code)
- framer-motion
- React Bits components (FluxLines, SpecularButton)
- AI assistance: Claude (code review, code assistance) 
