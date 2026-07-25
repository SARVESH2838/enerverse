EnerVerse logo + Smart Tile home-card repair

WHAT THIS FIXES
1. Removes the extra typed V from the ENER[V]VERSE logo.
2. Uses the enlarged leaf artwork as the only V:
   ENER + leaf-V + ERSE.
3. Updates the full approved home page so the Smart Tile card is visible,
   layered correctly, and links to /tile.
4. Prevents the featured card's decorative pseudo-element from covering text.

INSTALLATION

A. Replace these complete files:
   src/components/gateway/EnerVerseLogo.tsx
   src/app/home/page.tsx
   src/app/home/home.module.css

B. Open:
   src/app/globals.css

C. Copy the complete contents of:
   ENERverse_logo_global_css.txt

   Paste it at the absolute bottom of globals.css.

D. Save all files and hard-refresh:
   Ctrl + Shift + R

E. If Next.js does not refresh automatically:
   Ctrl + C
   npm run dev

RESULT
- The wordmark reads ENER + leaf-V + ERSE.
- The leaf V is larger and optically centred.
- The Smart Tile home card contains its title, description, tags and link.
- Clicking the card opens /tile.
