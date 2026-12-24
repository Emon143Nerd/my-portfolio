# Emon Bepari, portfolio

Live at https://my-portfolio-weld-zeta-76.vercel.app

Next.js, Tailwind CSS and three.js. Most text lives in `src/data/profile.ts`; project write-ups are in `src/components/Projects.tsx`.

- `src/components/Scene.tsx` draws the 3D particle sculpture. A section picks its shape with `data-shape` and its page colour with `data-tone`.
- `src/components/Replay.tsx` is the SalesFixr message replay.
- `src/components/FitCheck.tsx` is the ParkSim garage check.
- CVs and photos are in `public/`.

```bash
npm install
npm run dev
```
