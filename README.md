# Travel Log: Family Luggage’s Stories

Little illustrated books of our family journeys, live at **https://travellog.listedin.org**.

Each book reads like a short picture book. Every page has a square drawing in a top corner, with the story wrapped around it in an L shape. Swipe, use the ‹ › buttons or the a## On the shelf
Books are kept in year folders: `public/books/<year>/<month>-<adventure>.js`.

**2026**
- 12 · **The Reunion Winter**: a family, together again in Europe (14 chapters)
- 08 · **The Send-Off Summer**: settling our eldest into her exchange abroad (11 chapters, Van Gogh-inspired art)
- 06 · **The Perth Family Escape**: a winter road trip through the wild south-west (8 chapters)
- 06 · **Jakarta Days**: placeholder

**2025**
- 06 · **The Jeju Climb**: placeholder
- 05 · **The KL Shopping Run**: placeholder

gh-inspired summer art |

## Linking from the vlog
Every page has its own address, e.g. `https://travellog.listedin.org/#/dec2026/5` (Chapter III).
Use **🔗 Copy link to this page** under the book.

## Adding or editing
- Add an adventure as a file in its year folder, then list it in `public/books/index.js` (YEARS).
- A chapter is `{ towns, scene, glance, dates, title, text: [paragraph, paragraph] }`.
- Drawings are in `public/art.js` (vintage travel-poster scenes).

## Deploy
Every push to `main` deploys to Cloudflare Workers through GitHub Actions.
Needs the repository secret `CLOUDFARE_API_TOKEN_NEW5DEC26` (or `CLOUDFLARE_API_TOKEN`).

Version v0.5 · Jan 2027
