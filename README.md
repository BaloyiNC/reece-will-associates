# Reece Will Associates | Accounting & Business Advisory

A refreshed public-site preview alongside a fictional accounting operations and client-update workspace demo.

## Run locally

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. The landing page is the default view. Use its footer to open the **Employee workspace** or **Client login (demo)** preview.

To create and inspect a production build:

```powershell
npm run build
npm run preview
```

## Publish a preview

The GitHub Actions workflow builds and publishes the project to GitHub Pages whenever you push to `main`. In repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

The project preview URL is:

https://baloyinc.github.io/reece-will-associates/

The footer links open `#/workspace` and `#/client-login` views on that URL. They are demo views, not authenticated portals. The refreshed site is not yet installed on or connected to the existing `reecewill.co.za` hosting; the links from the preview point to the official firm's pages for services and contact.

## Demo walkthrough

1. Browse the public landing page and its service, approach, and platform sections.
2. Use the footer's **Employee workspace** link to scan client engagements, upcoming tasks, and service progress.
3. Open an engagement to review its sample actions and client updates.
4. Publish a sample client update or create a synthetic engagement; changes stay in this browser.
5. Use **Client login (demo)** to view a fictional client's published service updates.
6. Export a synthetic CSV or reset the browser's sample data from the staff workspace.

All workspace names and records are fictional. The hosted demo has no authentication, server, access controls, or private client data connection. Do not enter real client, financial, or confidential information. Browser changes are stored only in local storage on the current device.

See [PRODUCT.md](PRODUCT.md) for the current prototype scope. [PROJECT_REPORT.md](PROJECT_REPORT.md) is a historical report for the earlier legal-casework direction and is not the current product specification.
