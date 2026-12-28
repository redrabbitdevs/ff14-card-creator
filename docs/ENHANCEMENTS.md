# Enhancement ideas

1. **Split the editor into modules.** Separate canvas rendering, card state, import/export, and DOM controls so changes can be reviewed and tested independently.
2. **Add browser tests.** Exercise card editing, ZIP round trips, image export, and mobile layouts with Playwright. The current checks cover static project integrity.
3. **Validate imported cards.** Define a versioned schema and enforce field, image-size, and ZIP-entry limits before accepting external files.
4. **Improve storage resilience.** Move image-heavy cards to IndexedDB, report quota failures clearly, and add a backup/restore flow for the full library.
5. **Improve accessibility.** Add keyboard alternatives for moving stickers and portraits, audit focus handling in dialogs, and test contrast and screen-reader labels.
6. **Maintain game data separately.** Move worlds, jobs, and icon-set metadata into versioned data files with update notes and validation.
7. **Offer a deployment workflow.** Build the static site and deploy it to an appropriate private hosting environment after checking asset permissions and access requirements.
