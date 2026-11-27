# Astryx website

The site for the Astryx Client: a home page and a Download page, in Greek and English.
Built with React and Vite, with GSAP (ScrollTrigger and SplitText), Lenis for smooth scrolling,
and the React Bits `SplitText` component in `src/components/reactbits/`.

The idea of the design: the site is the client. The home page opens on the client's title screen
(`src/sections/Hero.jsx`), and further down is a working copy of the Right Shift mods menu
(`src/sections/ModMenu.jsx`). Headings use Tektur, text inside the game uses Tiny5, and body text
is Segoe UI as in the launcher. The colours are the launcher's, listed at the top of `src/styles.css`.

## Run it on your PC

```
npm install
npm run dev
```

Then open http://localhost:5180. `npm run build` makes the finished site in `dist/`.

## Put it on Netlify

Either way works:

- **Drag and drop:** run `npm run build`, then drag the `dist` folder onto https://app.netlify.com/drop.
- **From Git:** push this folder to a GitHub repository and import it in Netlify. `netlify.toml`
  already tells Netlify to run `npm run build` and publish `dist`.

After the first deploy, open the site in Netlify, go to **Forms** and turn on **form detection**,
then deploy once more. Feedback from the site then shows up under Forms, and Netlify can email it to you.

## Where things are

- `src/config.js`: version, download link, file size and SHA-256. Change these for each release.
- `src/data/versions.js`: every release and what it changed, in Greek and English, newest first. Add each new release on top: the Download page lists the changes of the version it offers, and `/versions/` shows them all.
- `src/strings.js`: every sentence in Greek and English, the mod list and the hotbar tour.
- `public/downloads/`: the setup (`Astryx-Setup-<version>.exe`) the Download button serves. For a new release,
  put the new setup here, delete the old one, and update `src/config.js`; the steps on the Download page
  take the file name from there.
- `public/shots/`: the screenshots, cropped from the in-game test shots.
- `public/logo-352.png`: the logo for sharp screens on the title screen, made from `astryx/resources/astryx.png`.

## The download file

The site offers one file: the Windows setup, which installs the launcher for the current user without
administrator rights. Java and the Astryx Client are inside it.

Netlify serves the 29 MB setup, but it recommends files under about 10 MB. If downloads are slow or fail,
upload the setup somewhere made for large files (for example a GitHub release), put that link in
`DOWNLOAD.url` in `src/config.js`, and delete `public/downloads/`.

## Small things that are easy to miss

- On the home page, Right Shift on its own (or "Open the menu" on the title screen) scrolls to the mods menu
  and puts the cursor in its search box, as the key opens the menu in the game.
- In the mods menu, typing searches (accents do not matter), the arrow keys move between mods, Space turns
  one on or off, and the Client switch pauses them all. Which mods start off is `OFF_AT_START` in `ModMenu.jsx`.
- On load, the world behind the title screen appears chunk by chunk from the middle (`WorldBackdrop.jsx`).
- In the tour, 1 to 9 pick a hotbar slot, holding C zooms the Zoom picture, and the Fullbright picture has a slider.
- The language follows the visitor's browser the first time, then their choice. `?lang=el` or `?lang=en` forces one.
- With "reduce motion" turned on in the system, there is no smooth scrolling, no chunk loading or pulsing
  splash text, and the tour becomes a simple list.
