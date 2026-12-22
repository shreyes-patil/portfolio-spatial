# shreyaspatil.me

Shreyas H Patil's portfolio: four Apple devices in a visionOS-style space.

- **MacBook (About):** a terminal you can type in. Try `help`, `projects`, `open santa` or `contact`.
- **iPhone (Projects):** an App Store Today tab for web and iOS work alike. Each card carries its platforms (Web, iOS). App cards play Simulator recordings (**See it run**); web projects show a browser window and open live.
- **iPad (Experience):** a timeline, newest first, with 2026 month by month.
- **Watch (Skills):** a Smart Stack of stats and the whole stack.

On phones the devices become a swipeable carousel. ← → turn the devices on desktop. Deep links: `#projects/santa`, `#experience`, `#skills`.

## Run it

Requires Node.js.

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # production build in dist/
```

Vite, React 19, TypeScript and Tailwind CSS 4. Vercel deploys `main` to production.

## Change the content

Everything lives in `constants.ts`: profile, projects, timeline, skills and stats. Demo videos and posters are in `public/demos`; app icons in `public/icons`.
