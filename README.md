# ENI VISUALS portfolio

A responsive static site. No npm dependencies or build step.

## Preview and deploy
- Extract the ZIP. Open index.html in a desktop browser, or run `python -m http.server 8000` from this folder and visit http://localhost:8000.
- To publish on Vercel, upload the contents of this folder to a GitHub repository, import that repository into Vercel and select the Other framework preset. No build command or environment variables are required. Serve the repository root as static files.
- All campaign images are supplied in assets/ as optimized WebP. The hero is live HTML text and CSS over the selected portrait, not a screenshot of a website.
- Heading uses a high-contrast italic serif font stack; the exact typeface in the AI mockup is not identifiable. Appearance varies by device.

## Videos
Copy your finished videos into the videos/ directory under these filenames:

- crunova.mp4
- lumera.mp4
- orvel.mp4
- vante.mp4
- vlyro.mp4
- showreel.mp4

Use H.264 MP4 with AAC audio, preferably web optimized (fast start), 720p or 1080p. The project cards will automatically detect and play files when they come into view, muted and looping. They pause offscreen or when the tab is hidden. The browser may block autoplay (e.g. low power mode); the still image remains visible. Reduced-motion and data-saving preferences disable automatic playback. Clicking a project opens a player with controls. The showreel is manually played in a modal. Without files, images and a clear missing-video message are used; no substitute clips are shown.

## Customize
- Edit project titles, descriptions and categories in script.js. Add matching image/video filenames for new projects.
- Edit the contact link in index.html if you prefer email or a booking link. It currently points to Instagram @eni.visuals.ai; no enquiry form or backend is connected.
- All projects are labeled independent concept campaigns, not paid client work. Review descriptions before publishing.
- The original concept images were retrieved from your available files; finished commercials were not available at creation.
- This website is not yet deployed. The mockup's style was recreated in HTML/CSS; generated typography and graphic placement are approximate.