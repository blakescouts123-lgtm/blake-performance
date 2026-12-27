# Blake Performance — iPhone Home Screen App (v1)

This is a **working offline-first starter app**, built without frameworks so you can publish it without installing developer software.

## Included

- Defaults: **7:00 am start / 3:30 pm finish** for 8 hours of work + a 30-minute unpaid break.
- Default wake-up: **5:30 am**, commute: **20 minutes** plus 10-minute travel buffer.
- Physical, mental, and emotional daily wins.
- Daily sleep, energy, soreness, weight, water, and reflections.
- Base/preseason gym + running plan, plus an alternative AFL match-week plan.
- Session and exercise checklists (not a replacement for your Hevy weight/reps log).
- Seven-day progress overview.
- Offline-capable Home Screen installation and local JSON export/import.

## Publish it (easiest route: GitHub Pages)

1. Sign into https://github.com and create a new repository, e.g. `blake-performance`.
2. For GitHub Free Pages, the repository must be **public**. Do **not** upload credentials, private health data, or real backup files.
3. Upload the **contents** of this folder to the repository root, including the `assets` folder, `.nojekyll`, and the `.webmanifest` file. If the file uploader hides `.nojekyll`, that's okay initially, since this site has no Jekyll-sensitive filenames.
4. In the repository, open **Settings → Pages**. For **Build and deployment**, select **Deploy from a branch**; choose **main**, **/(root)**, and **Save**.
5. Once the site is published, open the Pages URL on your iPhone in Safari.
6. Tap **Share → Add to Home Screen**, enable **Open as Web App** if shown, then tap **Add**.
7. The app stores data locally on that device. Use **Settings → Export JSON backup** regularly.

## Local desktop preview

From this folder, run:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000` in a browser. For installation on iPhone, use a published HTTPS site.

## Not included yet

- Automatic Garmin, Strava, or Hevy API syncing (the ChatGPT Hevy connection is separate).
- Push notifications or a scheduled backend.
- Accounts, cloud backups, secure remote access, a real-time AI coach.
- User-authored changes to individual training exercise lists.

## Development roadmap

1. Improve flexibility: editable workouts, upcoming football fixture dates, recurring goals.
2. Move personal records to a secure backend (with user login and an explicit data-privacy policy), while retaining offline caching.
3. Connect provider-authorised Hevy and Garmin/Strava APIs server-side; deduplicate imported activities.
4. Add notification scheduler and iOS Home Screen Web Push subscriptions.
5. Add a personalised AI coaching layer that distinguishes imported measurements from estimates.

## Privacy notes

The code makes no analytics or data upload requests. Data is stored in `localStorage` on the current device only, which is not a secure database. Other people using an unlocked device/browser profile might be able to access it. Avoid entering confidential medical information. Clearing browser data can delete records.

Exercise numbers displayed in the app are a historical **snapshot**, not a direct live Hevy integration. Training is a flexible starting template and should be adapted to injury symptoms and football sessions.
