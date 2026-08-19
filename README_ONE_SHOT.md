# EnerVerse One-Shot Recovery

This recovery deliberately preserves the EnerVerse UI and restores the tracked project
to the current GitHub `origin/main` state before applying one isolated authentication
reliability change.

## What it changes

Only `src/proxy.ts` is intentionally different from GitHub main after recovery.

The Proxy is restricted to authenticated/application routes:

- `/home`
- `/tile`
- `/solar`
- `/wind`
- `/flow`
- `/command`
- `/profile`

The public Gateway `/` and `/auth/*` routes no longer wait on a Supabase session refresh
before they can respond.

## What it does NOT change

- Gateway UI
- CSS
- GSAP
- Three.js
- `/home`
- `/tile`
- Supabase browser/server clients
- Google sign-in handler
- OAuth callback code
- public assets
- `.env.local`

## Run

Place `EnerVerse_OneShot_Recovery.ps1` anywhere, then run:

```powershell
powershell -ExecutionPolicy Bypass -File .\EnerVerse_OneShot_Recovery.ps1
```

The script assumes the project is at:

`D:\Projects\enerverse`

To use another path:

```powershell
powershell -ExecutionPolicy Bypass -File .\EnerVerse_OneShot_Recovery.ps1 -ProjectPath "D:\Your\Path"
```

After recovery:

```powershell
cd D:\Projects\enerverse
npm run dev
```

Open:

`http://localhost:3000`

## Authentication configuration after code recovery

Use the stable web configuration, not Google AI Studio preview URLs.

Supabase:
- Site URL: `https://enerverse-eight.vercel.app/`
- Keep allowed redirect: `http://localhost:3000/**`
- Keep allowed redirect: `https://enerverse-eight.vercel.app/**`
- AI Studio `run.app` redirect entries can be removed.

Google OAuth Web Client:
- JavaScript origin: `http://localhost:3000`
- JavaScript origin: `https://enerverse-eight.vercel.app`
- Authorized redirect URI:
  `https://axrzhodaqmunxgjnrzlb.supabase.co/auth/v1/callback`

Test production OAuth on Vercel rather than inside Google AI Studio Preview.
