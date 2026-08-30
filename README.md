# Raksha Bandhan Personalized Wishes

**Raksha Bandhan Personalized Wishes** is a mobile-first, shareable festival greeting experience. A visitor writes a name in Hindi or English, receives a personal Hindi wish with a stable URL, and can share or download the greeting card. The experience is intentionally frontend-only: no accounts, database, or secret keys are required.

## Features

| Feature                     | What it does                                                                                                                                              |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Personalized names          | Accepts Hindi or English names, including spaces, and inserts the name into the greeting card.                                                            |
| Hindi greeting              | Creates a warm Hindi Raksha Bandhan message with a crafted editorial presentation.                                                                        |
| Shareable personal links    | Uses named links such as `/wish/Parth` and `/wish/आरव%20शर्मा`, so a personalized link survives refreshes and can be sent directly.                       |
| WhatsApp and social sharing | Opens a prefilled WhatsApp message and uses native device sharing where available; copying the link is the fallback.                                      |
| Downloadable cards          | Exports the on-screen personalized card as a sharp PNG at three-times pixel density.                                                                      |
| Social metadata             | Provides static Open Graph/Twitter card tags and a 1200×630 festive preview image; browser metadata updates to reflect a named greeting after route load. |
| Card customization          | Lets users choose four card themes, three message tones, and an optional 140-character note; selections persist in the shared URL.                        |
| Recipient personalization   | Adds an optional recipient name that appears in the card, metadata, and shared message while the sender remains the signoff.                              |
| Theme preview carousel      | Presents three theme previews at a time with accessible previous/next controls for quick browsing on small screens.                                       |
| Mobile-first UI             | Supports small screens from 320px upward and expands into an asymmetric editorial desktop composition.                                                    |
| Festive visual system       | Uses the **Gota & Gulal** identity: ivory paper, raksha red, marigold gold, teal accents, and rakhi-inspired detail.                                      |

## Technology

The project uses React 19, TypeScript, Vite, Tailwind CSS, and `html-to-image` for browser-based PNG export. The application is a static single-page app, so Firebase Hosting is a suitable deployment target.[1]

## Local Development

Use Node.js 22 or a compatible current LTS release with pnpm 10.

```bash
pnpm install
pnpm dev
```

The development server prints a local URL. Enter a name, select **शुभकामना बनाएँ**, and test the generated URL by opening it in a new tab.

| Command        | Purpose                                                                                                 |
| -------------- | ------------------------------------------------------------------------------------------------------- |
| `pnpm dev`     | Start the Vite development server.                                                                      |
| `pnpm lint`    | Check repository formatting with Prettier.                                                              |
| `pnpm check`   | Run the TypeScript compiler without emitting files.                                                     |
| `pnpm test`    | Run the Vitest unit tests for name normalization, Unicode-safe routes, share copy, and malformed links. |
| `pnpm build`   | Create `dist/public`, the production static site used by Firebase Hosting.                              |
| `pnpm preview` | Serve the Vite production bundle locally for a quick visual check.                                      |

## Production Build

Build and validate the static bundle before deployment.

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm check
pnpm test
pnpm build
```

The Firebase configuration publishes `dist/public`, routes managed image paths to their optimized media URLs, and rewrites all application paths to `index.html`. This ensures a direct visit or refresh of `/wish/:name` is handled by the client.

## Firebase Hosting Setup

Create a Firebase project in the [Firebase console](https://console.firebase.google.com/) if you do not have one. Firebase Hosting initialization creates `firebase.json` and optionally `.firebaserc`; this repository includes `firebase.json` already and provides a safe project-alias template instead.[1] [2]

1. Install the Firebase CLI. Firebase documents Node.js 18 or later as the minimum for the CLI.[2]

   ```bash
   npm install -g firebase-tools
   ```

2. Authenticate and confirm the account can see the Firebase project.

   ```bash
   firebase login
   firebase projects:list
   ```

3. Connect this working copy to your Firebase project. Either initialize interactively or copy the example alias file.

   ```bash
   firebase init hosting
   # Choose your existing Firebase project.
   # Use dist/public as the public directory.
   # Select Yes when asked to configure a single-page app.
   # Do not enable automatic GitHub deploys unless you intend to configure credentials.
   ```

   Alternatively, replace `YOUR_FIREBASE_PROJECT_ID` in `.firebaserc.example`, save it as `.firebaserc`, and use that private project alias locally. Do not add secrets to the repository.

4. Build and deploy only the Hosting target.

   ```bash
   pnpm build
   firebase deploy --only hosting
   ```

Firebase serves Hosting sites over SSL by default and supports `web.app` and `firebaseapp.com` project subdomains.[1]

## Continuous Integration

`.github/workflows/ci.yml` runs for pull requests to `main` and pushes to `main`. It restores pnpm dependencies from cache, checks formatting, type-checks the application, runs the test command, and creates a production build. A failing check prevents the workflow from passing.

## Project Structure

```text
client/src/pages/Home.tsx          Main landing page and personalisation/share logic
client/src/components/GreetingCard.tsx  Exportable personalised greeting-card component
client/src/lib/wish.ts             URL-safe naming, share-copy, and browser metadata utilities
client/src/lib/wish.test.ts        Unit coverage for personalization and URL behavior
client/src/lib/themes.ts            Theme catalog, tone copy, defaults, and customization validation
client/src/index.css               Gota & Gulal design system and responsive styling
firebase.json                      Firebase Hosting configuration
.github/workflows/ci.yml           GitHub Actions validation workflow
```

## Notes for Maintainers

The experience intentionally stores no personal information remotely. The visitor’s name functions as the wish creator and is encoded directly in the URL path, such as `/wish/Gulshan%20Kumar`; avoid sharing sensitive information through that field. Theme, tone, and optional note selections are encoded as URL query parameters, so a shared link reproduces the same card presentation. Managed imagery is optimized for mobile and mapped through Firebase Hosting redirects, while greeting text is rendered locally in the browser.

The default Open Graph and Twitter metadata is present in the static HTML so social crawlers receive a festive preview image. The browser updates title and description once a named route loads, including the optional recipient name. Because Firebase Hosting serves this project as a static SPA, a crawler that does not execute JavaScript receives the generic rather than name-specific metadata. If named social-card previews are a launch requirement, add an SSR or edge metadata service as a separate, deliberate backend feature.

## References

[1]: https://firebase.google.com/docs/hosting/quickstart "Get started with Firebase Hosting"
[2]: https://firebase.google.com/docs/cli "Firebase CLI reference"
