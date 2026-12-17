# Wyn's Digital Space — full code pack

Complete standalone static portfolio, updated 17 December 2026. This is the HTML, CSS, JavaScript, and original PNG artwork for the latest revision, including the new Crystal Cat sprite and closer Mochi dialogue.

## Run locally
1. Extract the ZIP into a folder.
2. Open that folder in Visual Studio Code.
3. Open index.html with the Live Server extension. Alternatively, run `python -m http.server 8000` from the folder, then open http://localhost:8000.

No Node/npm install, compilation, framework, backend, API secrets, or database is required. A local HTTP server is recommended for consistent links, preferences, clipboard behavior, and public GitHub requests.

## Files
- index.html — home and interactive day/night pixel-art room
- projects.html, skills.html, about.html, contact.html — main pages
- enviroflow.html, schoolelect.html, helpdesk.html, bibliotheque.html — project detail pages
- playground.html — Crystal Cat, Book Nook, Mochi, Starfall Rush, and terminal
- style.css — site-wide responsive design, pixel-art sprites, transitions, and light/dark theme
- script.js — shared navigation, theme, terminal, cat interaction, and other utilities
- extras.js — animated Mochi states, room actions, and public GitHub repository integration
- play.js — birthday readings, book filtering and saving, cat controls, and arcade gameplay
- book-data.js — extended book catalogue (182 books in total, including the original nine in script.js)
- assets/ — original transparent PNG sprites, room illustrations, and decorative pixel artwork
- tools/render-mochi-sprites.py — optional original source for generating the additional Mochi and Crystal Cat assets; requires Pillow only if you want to regenerate those sprites, not to run the site

## Customize
Edit HTML for text and page content; edit style.css for layout and color. The astrology reading is a playful local calculation, not a factual prediction; no birthday is saved or transmitted by the site. Recommendations are curated suggestions, not a record of Wyn's own reading history. The reading list, cat counters, theme, and game best score are saved in local browser storage.

## Deploy
Upload the extracted files to the root of a static host such as GitHub Pages or Vercel. Keep all HTML/JS/CSS files and the assets folder together. Set no framework or build command for a basic static deployment. This pack excludes Git history, private credentials and ChatGPT Sites-specific hosting configuration. The sharing settings of a separate host are independent of the private ChatGPT Site.
