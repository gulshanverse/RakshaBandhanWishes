# Launch QA Notes

## Core and Deep-Link Findings

Named personalized links now render successfully for **Parth**, **Rahul Sharma**, **पार्थ**, **आरव शर्मा**, and a mixed Unicode name. Direct `/wish/:name` loading preserves the name in the form, page title, greeting-card heading, and card sign-off. A malformed or incomplete `/wish` URL reaches the required Hindi unavailable-wish recovery page.

The long-name test wraps across multiple lines instead of overflowing. It remains legible at the card scale, while the input field maintains standard horizontal input behavior when its full value exceeds the available width.

## Mobile Findings to Date

At 320px and 375px, the main calls to action remain within the viewport, the card remains fully visible, and Hindi typography remains readable. The optimized visual set reduces the four runtime images from approximately 21 MB to approximately 448 KB before caching, avoiding a material mobile payload risk.

The 360px pass also retained the full card frame, readable Hindi text, and vertically stacked share controls with sufficiently large tap areas. The `/wish/आरव शर्मा` route loaded directly and preserved the Hindi name through the page heading and card sign-off.

At 390px, a mixed Latin, Devanagari, and symbol name remained correctly encoded and visibly intact in both the page and card. At 414px, the default experience showed no clipped buttons, card overflow, or horizontal scrolling; the WhatsApp and download controls retain their full-width mobile treatment.

At 430px, the long-name card retained its visual frame and vertical rhythm rather than overflowing. The desktop check at 1440px confirms the intended asymmetric composition: the hero remains right-weighted, the card remains the central keepsake object, and the share controls are visually subordinate without becoming inaccessible.

## Remaining Checks

The production server returned `200 text/html` for both `/wish/Parth` and an unknown path, matching the Firebase Hosting SPA rewrite model. The router then renders the named greeting or the Hindi unavailable-wish recovery experience as appropriate.

Browser-console and network-request logs contained no runtime errors or failed requests from the QA pass. The page provides visible focus styles, labelled name input, semantic buttons/links, descriptive card accessibility text, and a `prefers-reduced-motion` override.

The remaining pass is final repository validation and the GitHub Actions run after pushing the launch-hardening commit.
