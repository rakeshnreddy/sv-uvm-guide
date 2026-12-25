# Recap pictures with text under 11 px

Made by `scripts/recap-text-sweep.cjs` against http://127.0.0.1:3212 on 2026-12-25. Sizes are rendered CSS px, read in the browser (light theme).

- Lessons with a recap card: 111; recap cards: 132; with a picture that holds text: 124.
- Cards with picture text under 11 px: **0** (at 1280: 0; in the narrowest two-column cell: 0; only at some other width from 480 to 1440: 0).
- Pages that failed to load or measure: 0.

Columns: each view gives the picture cell's width, the smallest readable text, and how many texts are under the floor. `Narrow` is the viewport where the card's two cells are still side by side and the picture cell is narrowest. `Worst` is the viewport, in 20 px steps from 480 to 1440, with the smallest text.

| Lesson | Line | Picture | Wide | 1280: cell, min, under | Narrow: viewport, cell, min, under | Worst: viewport, cell, min, under | Smallest texts (worst view) |
|---|---|---|---|---|---|---|---|
