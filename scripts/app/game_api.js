import { store } from "/scripts/engine/game_store.js";

export function getGameState() {
  return store.getState();
}

export function dispatchGameAction(action) {
  return store.dispatch(action);
}

export function subscribeToGame(listener) {
  return store.subscribe(listener);
}
