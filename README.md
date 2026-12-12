# BS03 Learn (`bs03learn`)

A German-language exam preparation web app built for 2nd-year culinary apprentices (*Ausbildung als Köchin/Koch*) preparing for the **Lernfeld-Klausur** at **Berufsschule BS03 in Hamburg**.

## Features

- **Lernübersichten** – Structured study sheets for *Fisch* (Lachs, Scholle), *Fleisch* (Schweinenacken, Rumpsteak/Rindfleisch), *Saucen & Fonds*, and *Fachrechnen*.
- **Karteikarten** – Interactive flashcards with self-rating and review queue.
- **Quiz & Klausur-Simulation** – Topic quizzes and timed/untimed mock exams.
- **Fachrechnen-Trainer** – Interactive *Materialverlust* and *Mehrwertsteuer* exercises with step-by-step solutions.
- **Suche & Glossar** – Full-text search across all worksheets and culinary terms (*Fachbegriffe*).
- **Lernfortschritt** – Local progress tracking via `localStorage`.

## Architecture

- **Zero-build static site:** Single `/index.html` in root (vanilla HTML/CSS/JS) deployed on **Vercel**.
- **Data pipeline (`npm run pd`):** Raw worksheets (`.docx`, `.doc`, `.pdf`) live in `/data/resources/`. Running `npm run pd` parses them into `/js/data-resources.js` as a structured JavaScript object queried dynamically by `index.html`.
- **Curated learning content:** Stored separately in `/js/learning-content.js` so re-running `npm run pd` after adding new worksheets never overwrites quizzes or flashcards.
- **Design:** Calm, dark-mode culinary aesthetic with custom dropdowns/modals, skeleton image loaders, responsive desktop/tablet/mobile layout, and Open Graph link previews.

## Updating Study Materials

1. Add or update `.docx`, `.doc`, or `.pdf` files in `/data/resources/`.
2. Run:
   ```bash
   npm run pd
   ```
3. Commit the updated `/js/data-resources.js` and deploy to Vercel.

For full development guidelines and design rules, see [AGENTS.md](./AGENTS.md).
