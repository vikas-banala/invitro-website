# INVITRO

Landing page for INVITRO: plant science, mycology, and natural compounds. Next.js App Router.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production check

```bash
npm run lint
npm run build
npm run start
```

## Go live (Vercel)

```bash
npx vercel login
npx vercel --prod
```

Then set `metadataBase` in `app/layout.tsx` to the public URL.

Contact form currently shows a success state only. Wire `app/api/contact` later if email delivery is required.
