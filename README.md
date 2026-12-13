# Narrative App

> IT 110 – Web Systems and Technologies · Final Project
> Caraga State University – College of Computing and Information Sciences

A single-page web application that turns data from a public API into a visual story, with user accounts and personal content (full CRUD) layered on top.

**Theme:** [TODO: one-line theme, e.g. "A journey through ..."]
**Public API used:** [TODO: API name + link]

---

## Features

- **Narrative presentation** – at least 3 ordered sections with an introduction and transitions, themed colors/fonts/imagery.
- **Public API integration** – data fetched server-side with Laravel's HTTP client, cached for [TODO: duration] with a fallback when the API is down.
- **Authentication** – registration, login, logout (Laravel React starter kit).
- **Custom CRUD** – users can create, view, edit, and delete their own [TODO: favorites / notes / reviews].
- **Inertia.js navigation** – page changes without full reloads.
- **Responsive design** – tested on desktop and mobile.

## Tech Stack

| Layer     | Technology                                  |
|-----------|---------------------------------------------|
| Backend   | Laravel, PHP                                |
| Frontend  | React, TypeScript, Inertia.js               |
| Styling   | Tailwind CSS, [TODO: shadcn/ui, Framer Motion, etc.] |
| Database  | PostgreSQL                                  |
| Build     | Vite                                        |

## Prerequisites

- PHP and Composer (PHP version required is listed in `composer.json`)
- Node.js (LTS) and npm
- PostgreSQL
- Git

## Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/axljaynemonteroso17-sys/narrative-app.git
   cd narrative-app
   ```

2. **Install dependencies**

   ```bash
   composer install
   npm install
   ```

3. **Create the environment file**

   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Create the PostgreSQL database**, then set these values in `.env`:

   ```env
   DB_CONNECTION=pgsql
   DB_HOST=127.0.0.1
   DB_PORT=5432
   DB_DATABASE=narrative_app
   DB_USERNAME=your_username
   DB_PASSWORD=your_password
   ```

5. **Add API settings to `.env`** (if the API needs a key):

   ```env
   [TODO: API_KEY=...]
   ```

6. **Run migrations and seed backup data**

   ```bash
   php artisan migrate --seed
   ```

7. **Build the frontend**

   ```bash
   npm run build
   ```

8. **Start the app**

   ```bash
   php artisan serve
   ```

   Open http://127.0.0.1:8000

For development with hot reload, run `npm run dev` in a second terminal instead of `npm run build`.

## Backup Data (offline demo)

The app includes seeded/cached data so it can still be demonstrated when the internet or the external API is unavailable.
[TODO: explain how it works, e.g. the seeder name and the cache fallback]

## Authentication, Sessions, and Cookies

[TODO: short explanation – how login creates a session, which cookie stores the session ID, how requests are authenticated, how CSRF protection works, and how users can only edit/delete their own records.]

## Database Design

[TODO: list the tables and columns for the user content, or paste a simple ERD.]

| Table | Purpose | Key columns |
|-------|---------|-------------|
| users | Accounts | id, name, email, password |
| [TODO] | [TODO] | [TODO] |

## Project Structure

```
app/Http/Controllers/   Laravel controllers (API + CRUD)
app/Models/             Eloquent models
database/migrations/    Database schema
database/seeders/       Backup / demo data
resources/js/pages/     React pages (Inertia)
resources/js/components/ Reusable UI components
resources/css/app.css   Global styles and theme
routes/web.php          Application routes
```

## Testing

```bash
php artisan test
```

A full test-case table (expected vs. actual results) is included in the project report.

## Team and Roles

| Member | Role | Main contributions |
|--------|------|--------------------|
| [TODO] | Project Lead / QA Lead | [TODO] |
| [TODO] | Technical Lead (Backend) | [TODO] |
| [TODO] | Technical Lead (Frontend) | [TODO] |
| [TODO] | Documentation & Styling Lead | [TODO] |

## Git Workflow

- `main` always holds working code (final push is due 1 day before the presentation).
- Each member works on their own branch (e.g. `feature/crud`, `style/theme`, `docs/readme`) and opens a pull request.
- Commit messages are short and descriptive, e.g. `Add favorites migration`.

## AI Tools, Templates, and Borrowed Code

- Starter kit: official Laravel React starter kit.
- AI tools used: [TODO: tool names and what they were used for]
- Borrowed code / libraries: [TODO]

## Acknowledgements

- Data provided by [TODO: API name].
- Instructors and classmates of IT 110.
