import { attachGameEvents, startGame } from "/scripts/engine/game_engine.js";
import { subscribeToGame } from "/scripts/app/game_api.js";
import { updateHandUI } from "/scripts/UI/render_hand.js";

// Enfileira renderizações da mão para evitar que duas compras iniciem animações ao mesmo tempo.
let renderQueue = Promise.resolve();

// O store notifica todos os subscribers após cada alteração. Este subscriber filtra apenas
// compras de cards e compara o estado anterior com o atual para descobrir quantos cards entraram na mão.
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

// Liga os eventos do mouse ao documento antes de iniciar o fluxo automático da partida.
attachGameEvents();
await startGame();
