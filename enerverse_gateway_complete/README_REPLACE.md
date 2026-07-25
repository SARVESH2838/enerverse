# EnerVerse Gateway — Complete Replacement Pack

This pack replaces the current gateway/login implementation with:

- Real EnerVerse-style wordmark built as responsive vector UI
- Premium white-and-green login gateway
- Grand opening animation
- Compact, balanced access card
- Prototype-inspired cinematic park
- Tensile canopy
- Hexagonal smart-tile pathway
- Central energy tower
- Command hub, entrance arch, kiosks and benches
- Smoothly rotating prototype-inspired vertical-axis wind turbine
- Pointer parallax, card tilt, spotlight and magnetic primary button
- Guest navigation to `/home`

## Fastest installation

### Option A — Automatic installer

1. Extract this ZIP anywhere.
2. Double-click `install-enerverse.cmd`.
3. The default project path is:

   `D:\Projects\enerverse`

4. The installer creates a timestamped backup beside the project.
5. It copies every required file and installs/refreshes `gsap` and `lucide-react`.
6. Run:

```powershell
cd D:\Projects\enerverse
npm run dev
```

7. Open:

`http://localhost:3000`

### Option B — Manual replacement

Copy the contents of `payload/` into the root of:

`D:\Projects\enerverse`

Allow Windows to replace the matching files.

Then run:

```powershell
cd D:\Projects\enerverse
npm install gsap lucide-react
npm run dev
```

## Files replaced

- `next.config.ts`
- `src/app/layout.tsx`
- `src/app/globals.css`
- `src/app/page.tsx`
- `src/app/home/page.tsx`
- `src/components/gateway/GatewayPage.tsx`
- `src/components/gateway/EnerVerseLogo.tsx`
- `src/components/gateway/CinematicPark.tsx`

## Safety

The installer does not delete your project. It creates a backup before copying.

## Authentication

Google, Email and Command Centre are currently visual placeholders. The Guest route works now. Real Supabase authentication should be connected only after this gateway design is approved.
