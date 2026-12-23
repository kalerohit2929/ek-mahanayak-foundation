# Ek Mahanayak Foundation – audit fixes

## Applied
- Added `/mr` homepage route and language-aware page metadata (`lang` and title).
- Corrected Navbar section destinations and language switching behavior.
- Updated the Foundation section ID to avoid a duplicate `about` ID.
- Added Marathi/English content switching to Journey, Philosophy, Our Work, Join Mission, About, Contact and Footer.
- Added English captions for the Our Work image cards.
- Updated Footer links to point to real homepage sections; removed the inactive Impact link.
- Added the missing TypeScript and Vite configuration files required by the configured build script.

## Still requires attention
- The dedicated `/ambedkar` page remains English. In Marathi mode, the Ambedkar menu item and language switcher lead to the Marathi Buddha/Ambedkar teaching section instead of presenting an untranslated page.
- The Ambedkar page references eight files under `/images/ambedkar/` that are not included in the supplied ZIP. Add the correct images before publishing that page.
- `Impact.tsx` references four missing image files, but Impact is currently commented out on the homepage. If you enable it, add those assets first.
- A dependency installation timed out in this environment, so a production build could not be run. Run `npm ci` and `npm run build` locally to verify the final result.
