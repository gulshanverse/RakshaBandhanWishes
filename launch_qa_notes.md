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

## Theme Customization QA

The 390px pass shows four selectable color themes, three tone choices, and an optional note field fitting into the existing editorial flow without clipping or horizontal overflow. A direct Neelam link preserves its selected theme, tone, and note in the page controls and card preview. The 1440px Gulabi pass keeps the customization atelier aligned with the asymmetric hero while the card remains the visual centerpiece.

Theme state is encoded in the personalized URL through `theme`, `tone`, and `note` query parameters, with invalid values falling back to the classic defaults. The card export receives the same state as the on-screen card.

## Theme Review

The final desktop review confirms the customization atelier feels integrated with the Gota & Gulal identity rather than added as a generic control panel. The four theme options, three tones, and note field maintain the Hindi-first hierarchy, asymmetric composition, and keepsake-card centerpiece. The selected Neelam preview reads as a distinct stationery variation while preserving the same brand system. Visual review recommendation: ship the current direction.

## Recipient and Carousel QA

The 390px personalized route renders the recipient name in the card, while the sender remains in the signoff. The compact carousel displays three theme cards with previous/next controls and keeps the selected Neelam state visible. The 1440px route renders the Gulabi theme with a recipient name and preserves the asymmetric composition without horizontal overflow. Recipient, theme, tone, and note state are represented in the direct URL.

## Regional Relationship QA

At 390px, a Bengali Sister route renders Bengali address and message copy with the recipient name in the card; a Marathi Brother route renders the Marathi message and brother-specific address with no clipping or horizontal overflow. The language selector, relationship chips, and theme carousel remain compact and thumb-friendly above the sender/recipient form.
