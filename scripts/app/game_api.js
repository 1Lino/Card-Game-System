import { store } from "/scripts/engine/game_store.js";

// Fachada pública para os módulos da aplicação. Consumidores de UI não precisam
// importar o store diretamente nem conhecer os detalhes da implementação interna.
export function getGameState() {
  return store.getState();
}

export function dispatchGameAction(action) {
  return store.dispatch(action);
}

export function subscribeToGame(listener) {
  return store.subscribe(listener);
}
