# Blake Performance 2.0 — Personal iPhone app

An offline-first, personal training/lifestyle dashboard designed for Blake's hybrid strength, AFL, running and recovery priorities. Default weekday work **7:00 AM to 3:30 PM**, with 8 hours of work + 30-minute unpaid lunch.

## Update your existing GitHub Pages website

Repository: `https://github.com/blakescouts123-lgtm/blake-performance`
Live site (when published): `https://blakescouts123-lgtm.github.io/blake-performance/`

1. **Backup the old app first.** In the existing app, Settings → Export JSON backup. Save it securely. Version 2 attempts to migrate existing version 1 daily wins, sleep, water and weight records automatically on the **same device and same website URL**. It does *not* transfer data between your desktop and iPhone.
2. Download and **extract** the `blake-performance-v2.zip` file.
3. On your PC, open your GitHub `blake-performance` repository. Upload the **contents** of the extracted package to the repository root (`index.html`, `app.js`, `styles.css`, `manifest.webmanifest`, `service-worker.js`, `.nojekyll`, `assets/`). **Keep the exact filenames.** Existing files must be replaced in the root rather than placed inside a new nested folder.
4. Commit the changes. Your existing **Settings → Pages → Deploy from branch → main → /(root)** configuration stays the same.
5. When GitHub Pages finishes deployment, open the site on your iPhone and reload. If the old version remains, force-close the Home Screen app, open the website in Safari once, and reload (service worker/cache can retain older assets briefly). The app title stays `Blake Performance`.
6. Start at Settings to enter body weight, height, age and equation option for a first-pass calorie estimate; Recovery to enter Garmin metrics; Training to edit your week; Food to choose a repeatable menu.

## Features available *now* (no server or account required)

- Daily **physical, mental and emotional wins**, plus daily checklist and journal.
- Weekly base/AFL templates; move one session, swap all sessions between days, add sessions, reorder/add/remove exercise slots.
- **Movement-pattern-safe substitutes:** presses stay horizontal or vertical presses, rows remain horizontal pulls, etc. Weekly pattern coverage shows planned sets. Wrist-friendlier alternatives are options, not a clinical injury clearance.
- Log load, reps, RPE and set completion; mark sessions complete.
- Recovery dashboard: manually enter Garmin Training Readiness, sleep score, hours, HRV, RHR, Body Battery, scale weight, steps, water, energy and soreness. A separately labelled app heuristic is available if Garmin Training Readiness was not entered. It is **not Garmin's score** and should not be treated as medical advice.
- Manual running/AFL/swimming/cycling activity log. **Import normalized CSV/JSON** (download template). Official full Garmin ZIP, raw FIT, and arbitrary proprietary JSON aren't automatically parsed.
- Import normalized **Hevy-style CSV** with `start_time,exercise_title,weight_kg,reps` and review lifting bests in Progress. The connected Hevy ChatGPT plugin is separate and doesn't automatically sync your website.
- Nutrition: estimated maintain/bulk/cut calories and protein/fat/carb guides; profile required; food library and repeatable daily menu with variable portions; pre/post workout notes. Meal energy values are illustrative. BMR uses a Mifflin equation constant +5/−161 or a manually entered value; the total-energy estimate depends on adjustable activity factor and is not a calibrated expenditure measurement.
- Export/import complete v2 backup JSON (includes sensitive health information; store securely).
- Download calendar reminders as an `.ics` file. These are not automatic app push notifications.
- Coach tab: rule-based daily guidance and a copyable ChatGPT brief. **Optional AI endpoint** in `worker/` with explicit consent (see worker README).

## NOT YET implemented

- Direct Garmin Personal API sync, Garmin scale sync, direct Strava sync, direct Hevy OAuth/key sync. These require a secure backend, authentication and provider setup. Garmin's publicly documented Personal API does not reliably expose the proprietary *Training Readiness* value itself; manual entry remains available.
- Automatic cross-device cloud synchronization or user accounts.
- True background push alerts; download `.ics` calendar reminders as a first step.
- Full AI functionality without deploying the optional backend.

## Privacy

GitHub Pages publishes **code**; the app uses device-only localStorage and does not upload entries automatically. The code is public if your GitHub Pages repository is public, but individual entries you create are not committed to GitHub. Do not upload your personal Garmin export or AI/Hevy/Garmin API keys to the repository. Browser data can be lost; back up frequently. Imports use only files you choose.

## Project files

- `index.html` — entry point
- `styles.css` — responsive UI
- `app.js` — all browser logic
- `manifest.webmanifest`, `service-worker.js`, `assets/` — installable iPhone PWA/offline support
- `worker/` — **optional** AI backend code (do not attempt to publish secrets into GitHub Pages)

## Research basis

- ACSM resistance training update (2026): https://acsm.org/resistance-training-guidelines-update-2026/
- ISSN protein and exercise: https://pmc.ncbi.nlm.nih.gov/articles/PMC5477153/
- Garmin Personal API: https://developer.garmin.com/gc-developer-program/personal/personal-faq/
- Hevy API: https://developers.hevy.com/

*The app is a personal tool and is not a medical device or substitute for a registered dietitian, sports physician or physiotherapist.*
