# Production Validation Notes

## Automated Checks

The following commands completed successfully on the final source state:

| Check        | Result                                                                                |
| ------------ | ------------------------------------------------------------------------------------- |
| `pnpm lint`  | Passed; Prettier reported no formatting violations.                                   |
| `pnpm check` | Passed; TypeScript completed without errors.                                          |
| `pnpm test`  | Passed; the configured Vitest command exited successfully with no test files present. |
| `pnpm build` | Passed; Vite created the Firebase-ready static bundle in `dist/public`.               |

The Vite build reports a non-blocking bundle-size advisory for the generated JavaScript. It does not prevent a production build or Firebase Hosting deployment.

## Visual and Responsive Checks

| Scenario               | Result                                                                                                                                                          |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Desktop landing page   | Verified at 1280px wide; the asymmetric hero, personalized-card focus, sharing controls, and lower ritual section render without visible overlap.               |
| Mobile landing page    | Verified at 390px wide; the layout folds into a readable vertical keepsake flow with no apparent horizontal overflow.                                           |
| Personalized deep link | Verified at 375px wide with `?to=Gulshan%20Kumar`; the input, section heading, and greeting card all render the supplied English name after a direct page load. |

## Manual Browser Checks to Perform Before a Public Launch

Use a production-domain build to test the operating-system share sheet, WhatsApp redirect, clipboard permission behavior, and browser PNG download handling. These integrations are deliberately client-side and depend on the visitor’s browser capabilities.
