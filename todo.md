# Launch QA Checklist

- [x] Exercise create, copy-link, share, deep-link, history, and create-another-wish flows with English, Hindi, spaced, long, and Unicode names.
- [x] Verify responsive layout and tap targets from 320px through 430px and at desktop widths.
- [x] Validate card PNG output, accessible semantics, reduced-motion behavior, and runtime errors.
- [x] Implement named `/wish/:name` links, graceful unknown-route fallback, and metadata/social-sharing hardening.
- [x] Confirm Firebase SPA rewrite behavior and production build quality.
- [x] Commit, push, and confirm the final CI run passes on `main`.

- [ ] Add selectable card themes with shareable customization state.
- [ ] Add user controls for greeting message, accent treatment, and card presentation while preserving export and accessibility.
- [ ] Validate every theme at mobile and desktop sizes, then sync and push the feature.

- [ ] Add a recipient-name field with validation and shareable URL persistence.
- [ ] Add an accessible theme preview carousel with browse and selection controls.
- [ ] Validate recipient-aware cards, sharing, export, carousel keyboard behavior, and responsive layouts, then sync and push.

- [ ] Add Brother/Sister/other relationship labels with tailored Hindi greeting copy.
- [ ] Add regional message packs for Hindi, Hinglish, Bengali, Marathi, Tamil, Telugu, and Punjabi contexts.
- [ ] Persist language and relationship choices in shared URLs and validate card, sharing, metadata, export, and responsive states.
