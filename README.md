# Flappy Bird Clone

A small browser-based Flappy Bird clone built with HTML, CSS, and vanilla JavaScript. The game uses an HTML canvas to draw the bird and pipes.

## Run the game

No build step or package installation is required. Open `index.html` in a web browser.

Alternatively, run a local static server from the project folder:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Controls

- **Space**, **Arrow Up**, or **X**: flap
- After game over, press one of these controls to restart

Avoid the pipes and try to get the highest score.

## Project structure

- `index.html` — page and canvas
- `flappybird.css` — page and canvas styling
- `flappybird.js` — game loop, movement, pipes, collision detection, and scoring
- `images/` — bird, pipe, and background images
- `sound/` — sound effect and music files
