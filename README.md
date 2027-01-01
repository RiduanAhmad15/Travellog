# Travel Log

Little illustrated books of our family journeys, live at **https://travellog.listedin.org**.

Each book reads like a short picture book. Every page has a square drawing in a top corner, with the story wrapped around it in an L shape. Swipe, use the ‹ › buttons or the arrow keys to turn pages.

## On the shelf (2026)
| Book | Month | Status |
|---|---|---|
| **The Reunion Winter**: a family, together again in Europe | December 2026 | 14 chapters |
| **The Send-Off Summer**: settling our eldest into her exchange abroad | August 2026 | 11 chapters, Van Gogh-inspired summer art |

## Linking from the vlog
Every page has its own address, e.g. `https://travellog.listedin.org/#/dec2026/5` (Chapter III).
Use **🔗 Copy link to this page** under the book.

## Adding or editing
- Books live in `public/books/` (one file each). Add a new book to `public/books/index.js` to put it on the shelf.
- A chapter is `{ towns, scene, glance, dates, title, text: [paragraph, paragraph] }`.
- Drawings are in `public/art.js` (vintage travel-poster scenes).

## Deploy
Every push to `main` deploys to Cloudflare Workers through GitHub Actions.
Needs the repository secret `CLOUDFARE_API_TOKEN_NEW5DEC26` (or `CLOUDFLARE_API_TOKEN`).

Develop by MohdRiduan
