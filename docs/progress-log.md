# Progress Log

Running notes for the project report. Add a short entry whenever something notable happens (a bug, a fix, a decision, a test result, a load-time measurement).

---

## Challenges and Solutions

### 2026-12-14 – Running the starter kit on Android (Termux)

- **Challenge:** `npm run build` failed. The starter kit's build script calls `vp` (vite-plus), which needs a native binary that has no Android/ARM64 build (`Cannot find module './vite-plus.android-arm64.node'`).
- **Challenge:** Plain `vite` also failed on the project's `vite.config.ts` because it imports `lazyPlugins` from `vite-plus`, which regular Vite does not provide.
- **Challenge:** Vite 8 bundles rolldown, which also needed its native Android binding.
- **Solution:** Made a local-only copy of the config (`vite.termux.config.ts`, listed in `.git/info/exclude`) that uses plain `defineConfig` from `vite` without `lazyPlugins` and the lint/fmt blocks. Installed the Android rolldown binding with `npm install --no-save @rolldown/binding-android-arm64` so `package.json` and `package-lock.json` stay unchanged.
- **Build command used on Termux:** `npx vite build --config vite.termux.config.ts`
- **Result:** Build succeeded (about 9.7 s) and `public/build/manifest.json` was generated. The app ran at `127.0.0.1:8000`.

### 2026-12-14 – Email verification screen after registering

- **Challenge:** After registering, the app showed the "Email verification" page and no email arrived.
- **Cause:** Local mail is not sent for real in development.
- **Solution:** Marked the local test user as verified in the database, with no code changes.

---

## Test Cases

| # | Feature | Steps | Expected | Actual | Status |
|---|---------|-------|----------|--------|--------|
| 1 | App loads | Run `php artisan serve`, open `127.0.0.1:8000` | Welcome page shows with Log in / Register | Welcome page loaded | Pass |
| 2 | Registration | Fill the Register form | Account created, email verification page shown | Verification page shown | Pass |
| 3 | Dashboard access | Verify the account, open the dashboard | Dashboard loads | Dashboard loaded | Pass |
| 4 | Logout | Click Log out | Returns to the welcome/login page | Not yet tested | – |
| 5 | Login | Log in with the test account | Dashboard loads | Not yet tested | – |
| 6 | [TODO] | | | | |

---

## Load-Time Results

Record page-load times before and after optimization (for example: API caching, lazy loading, pagination).

| Page | Before optimization | After optimization | What changed |
|------|---------------------|--------------------|--------------|
| [TODO] | [TODO] ms | [TODO] ms | [TODO] |

How measured: [TODO: e.g. browser DevTools Network tab, "Load" time, cache cleared, same device]

---

## Decisions

- [TODO: API chosen and why]
- [TODO: theme and color palette]
- [TODO: cache duration and why]

---

## AI Tools Used (for disclosure)

| Tool | Used for | Member |
|------|----------|--------|
| Claude | Troubleshooting the Termux build setup, drafting the README skeleton and this log | [TODO] |
| [TODO] | | |

---

## Work Distribution

| Member | Role | What they did |
|--------|------|---------------|
| [TODO] | Documentation & Styling Lead | README, progress log, styling/theme |
| [TODO] | [TODO] | [TODO] |
