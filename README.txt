DRIVING-IN-AUSTRIA GUIDE — deploy folder
========================================

WHAT'S HERE
  index.html ............ the Arabic guide (this is what your friend opens)
  en.html ............... the English guide (for you)
  manifest.webmanifest .. makes the Arabic guide installable as an app
  sw.js ................. service worker; makes it work offline after first open
  icon-*.png, apple-touch-icon.png, favicon-32.png .. app icons

HOST IT (Netlify Drop — no account needed to start)
  1. Go to  https://app.netlify.com/drop
  2. Drag THIS WHOLE FOLDER onto the page.
  3. You get a URL like  https://something-random.netlify.app
     - Arabic guide:  the bare URL  (…netlify.app/)
     - English guide: …netlify.app/en.html
  4. (Optional) Claim the site to rename it to something tidier.

SEND YOUR FRIEND
  The bare URL. To install it as an app on Android, tell him:
  open the link in Chrome → menu (⋮) → "Add to Home screen" / "Install app".
  It then works offline, full screen, with an icon — no Play Store needed.

IMPORTANT
  The paths inside are root-relative (/sw.js, /icon-192.png …), which is correct
  for Netlify (site served at the domain root). If you ever host it in a
  sub-folder instead, those paths need adjusting.
