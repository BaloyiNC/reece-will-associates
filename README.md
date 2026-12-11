# Reece Will Associates — Casework demo

A browser-based legal matter-tracking and client-update prototype. This is a new MVP scaffold: there was no existing website source in the project folder when work began.

## Run locally

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. To create and check a production bundle:

```powershell
npm run build
npm run preview
```

## Publish a client preview

The GitHub Actions workflow builds and publishes the site to GitHub Pages whenever
you push to `main`. In the repository settings, set **Pages → Build and deployment
→ Source** to **GitHub Actions**. After the first successful workflow run, the
preview will be available at:

https://baloyinc.github.io/reece-will-associates/

The Vite base path is configured for this repository's Pages URL. If the repository
name changes, update `base` in `vite.config.ts` to match the new project path.

## Demo walkthrough

1. Use **Overview** to scan upcoming work and follow the matter journey.
2. Open **Matters**, select a case, and review its status, next milestone, tasks, and staff-only note.
3. Complete a task or change the case status. Changes are saved to this browser's local storage.
4. Choose **Publish client update** in a matter and write a client-safe update.
5. Switch to **Client preview** in the top-right account control. Select the corresponding synthetic client to see only that client's matter and published updates.
6. Add a matter or export a synthetic CSV from the staff workspace.

All names and matter records are fictional demo data. Do not enter real client, privileged, or confidential information. The staff/client switch is a demonstration control, not authentication or access control. Data is held only in the current browser and is not shared with another person or device.

See [PROJECT_REPORT.md](PROJECT_REPORT.md) for product assumptions, limitations, production considerations, roadmap, and financial planning inputs.
