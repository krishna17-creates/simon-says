# Simon Says (early-stage)

Simple browser-based Simon Says game implemented with plain HTML, CSS and JavaScript.

Files
- `index.html` — main page and DOM for the four color buttons and score display
- `script.js` — game logic (sequence generation, input handling, level tracking)
- `style.css` — styling and visual feedback (flash / user flash / disabled state)

How to play
- Open `index.html` in a browser.
- Press any key to start the game.
- The game lights up a sequence of colors (orange, blue, green, yellow). Watch the sequence, then click the colored boxes in the same order.
- Each correct full sequence advances you to the next level (the sequence grows by one color).
- If you click the wrong color the game ends and shows your score; press any key to start again.

Gameplay details (implementation notes)
- Start: pressing any key sets `started = true` and calls `levelUp()`.
- Sequence: `gameSeq` stores the generated color sequence; `userSeq` stores the player's clicks.
- Level progression: each correct round increments `level` and pushes a new random color to `gameSeq`.
- Visual feedback: CSS classes `flash` and `userFlash` provide light/dark flashes when the game chooses a color and when the user clicks.
- Disable input between runs using the `disabledbutton` class.
- Highest score is shown in the page header (the implementation updates the page span with the best score seen).

Technologies used
- HTML
- CSS
- Vanilla JavaScript (DOM API, event listeners)

