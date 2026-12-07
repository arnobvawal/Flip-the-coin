# Flip the Coin

A responsive coin-flip game built for the [devChallenges Flip The Coin challenge](https://devchallenges.io/challenge/flip-the-coin).

![Flip the Coin project thumbnail](./thumbnail.jpg)

## Features

- Flip the coin by clicking either the coin or the **RANDOM** button.
- Watch the coin animate and see the resulting side displayed.
- Prevents additional flips while an animation is in progress.
- Responsive layout styled with Tailwind CSS.

## Built with

- Semantic HTML
- Tailwind CSS v4.3.5
- Vanilla JavaScript

## Softwares used

- VS code
- Git bash
- Node.js

## Run locally

1. Install [Node.js](https://nodejs.org/).
2. Install the project dependencies:

   ```sh
   npm install
   ```

3. Start the Tailwind CSS watcher:

   ```sh
   npm run dev
   ```

4. Open `index.html` through a local static web server, such as the VS Code Live Server extension. The `dev` script compiles CSS; it does not start a web server.

## Project files

- `index.html` — game markup and Tailwind utility classes
- `JS/script.js` — flip selection, animation, and result updates
- `src/input.css` — Tailwind entry point and font theme
- `src/output.css` — generated stylesheet
- `resources/` — coin and shadow SVGs
