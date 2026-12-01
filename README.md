# Card Game Systems

A web-based card game system built with HTML, CSS, and JavaScript. This project includes prototypes for game animations, logic separation, and core game mechanics.

## Features

- **Card Mechanics**: Drawing, summoning, and battling cards
- **Game Phases**: Turn-based gameplay with distinct phases
- **UI Rendering**: Board, field, and hand visualization
- **Animations**: Smooth transitions for card actions
- **State Management**: Centralized game state and reducer logic

## Project Structure

- `index.html`: Main entry point
- `animation_prototypes/`: HTML files demonstrating card animations (defeat, draw, summon, etc.)
- `logic_prototypes/`: HTML files for game logic experiments
- `scripts/`: JavaScript modules
  - `Game.js`: Main game class
  - `Main.js`: Entry point
  - `actions/`: Action handlers (draw card, use card, events)
  - `engine/`: Core game engine (store, reducer, state, phases)
  - `UI/`: Rendering components (board, field, hand)
- `styles/`: CSS files for styling and animations
- `TODO.txt`: Development notes

## Technologies

- HTML5
- CSS3
- JavaScript (ES6+)

## Setup and Usage

1. Clone or download the project.
2. Open `index.html` in a modern web browser.
3. Interact with the game interface.

No additional dependencies or build steps required.

Game state is managed by the singleton store in `scripts/engine/game_store.js`.
Modules can read it with `store.getState()`, change it through
`store.dispatch({ type: "ACTION_NAME", ... })`, and listen for changes with
`store.subscribe(listener)`. Reducer actions are defined in
`scripts/engine/game_reducer.js`; game rules should update state through this
store rather than mutating state objects directly.

## Contributing

Feel free to submit issues or pull requests for improvements.

## License

This project is open-source.