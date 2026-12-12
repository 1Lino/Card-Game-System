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

## Arquitetura e fluxo de dados

O projeto separa estado, regras, ações e interface:

- `scripts/engine/game_state.js`: define o estado inicial e fornece cópias isoladas do estado.
- `scripts/engine/game_store.js`: implementa o singleton do jogo, notifica listeners e expõe `getState()`/`dispatch()`.
- `scripts/engine/game_reducer.js`: interpreta actions e decide quais regras são aplicadas.
- `scripts/actions/`: executa operações específicas, como comprar e invocar cards.
- `scripts/engine/game_phases.js`: controla a sequência das fases da partida.
- `scripts/app/game_api.js`: é a fachada recomendada para ler, alterar e observar o store.
- `scripts/UI/`: cria o tabuleiro e mantém mão, campo e prompts sincronizados com o estado.
- `scripts/services/`: carrega e consulta os dados dos cards sem acoplar o JSON à interface.
- `Data/cards.json`: base de dados simples dos cards; o estado guarda apenas seus IDs.

Fluxo principal:

```text
Evento da UI
  -> handle_events.js
  -> dispatchGameAction(...)
  -> game_store.js
  -> game_reducer.js
  -> action específica
  -> novo estado
  -> listeners da UI
```

Módulos podem ler o estado com `getGameState()`, enviando mudanças por
`dispatchGameAction({ type: "ACTION_NAME", ... })` e reagindo com
`subscribeToGame(listener)`. As regras devem atualizar o estado por meio de uma
action do reducer, em vez de mutar objetos recebidos diretamente.

## Contributing

Feel free to submit issues or pull requests for improvements.

## License

This project is open-source.