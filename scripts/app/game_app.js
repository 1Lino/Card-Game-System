import { attachGameEvents, startGame } from "/scripts/engine/game_engine.js";
import { subscribeToGame } from "/scripts/app/game_api.js";
import { updateHandUI } from "/scripts/UI/render_hand.js";

let renderQueue = Promise.resolve();

subscribeToGame((state, action, previousState) => {
  if (action.type !== "DRAW_CARDS") return;

  const player = action.player ?? state.turn.player;
  const cardsDrawn =
    state[player].hand.length - previousState[player].hand.length;

  if (cardsDrawn <= 0) return;

  const renderState = {
    ...state,
    turn: { ...state.turn, player },
    [player]: {
      ...state[player],
      actions: { ...state[player].actions, drawsRemaining: cardsDrawn },
    },
  };

  renderQueue = renderQueue.then(() => updateHandUI(renderState));
});

attachGameEvents();
await startGame();
