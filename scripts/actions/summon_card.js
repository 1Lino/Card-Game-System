import { dispatchGameAction } from "/scripts/app/game_api.js";

// Adaptadores usados pela UI para despachar actions sem precisar conhecer o store.
export function summonCard(cardId) {
  if (typeof cardId !== "string") {
    throw new TypeError("summonCard requires a string cardId.");
  }

  return dispatchGameAction({ type: "SUMMON_CARD", cardId });
}

export function clearSelectedCard(cardId) {
  return dispatchGameAction({ type: "CLEAR_SELECTED_CARD", cardId });
}
