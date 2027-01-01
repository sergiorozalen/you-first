# You First / Tú primero

A conversation game for two people and one phone, in English (default) and Spanish. One reads a question aloud, the other answers first, then they swap. Three levels, each more personal than the last, and any question can be skipped.

It follows the method of Aron, Melinat, Aron, Vallone and Bator, [“The Experimental Generation of Interpersonal Closeness”](https://doi.org/10.1177/0146167297234003) (1997). The questions are our own, not the 36 from the study.

Static site: no build step, server or cookies. Names and progress stay in the player's browser.

- **Edit the questions:** `questions.js`, one per line, both languages together.
- **Words of the page:** `T`, in `index.html`. `?lang=es` opens it in Spanish.
- **Look:** `ink.css` and `ink.js`, the same two files in every Iramala Games game.
- **List of games:** comes from `games.js` in [iramala](https://github.com/sergiorozalen/iramala).
- **Publish:** every push to `main` goes live through GitHub Pages.
