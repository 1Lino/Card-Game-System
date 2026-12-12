import { drawCard } from "/scripts/actions/draw_card.js";
import { useCard } from "/scripts/actions/use_card.js";
import { getGameState } from "/scripts/engine/game_state.js";

// Único ponto que decide como uma action transforma o estado da partida.
// Actions desconhecidas ou com dados inválidos falham explicitamente em vez de serem ignoradas.
export function gameReducer(state, action) {
  switch (action.type) {
    case "DRAW_CARDS":
      return drawCard(state, action.player);

    case "SUMMON_CARD":
      if (typeof action.cardId !== "string") {
        throw new TypeError("SUMMON_CARD requires a string cardId.");
      }
      return useCard(state, action.cardId);

    case "SELECT_CARD": {
      if (typeof action.cardId !== "string") {
        throw new TypeError("SELECT_CARD requires a string cardId.");
      }
      const nextState = getGameState(state);
      nextState.selection.selectedPlayerCardId = action.cardId;
      return nextState;
    }

    case "CLEAR_SELECTED_CARD": {
      if (
        action.cardId &&
        state.selection.selectedPlayerCardId !== action.cardId
      ) {
        return state;
      }
      const nextState = getGameState(state);
      nextState.selection.selectedPlayerCardId = null;
      return nextState;
    }

    case "SET_EVENT": {
      if (!["hover", "click"].includes(action.event)) {
        throw new Error(`Invalid game event "${action.event}".`);
      }
      return {
        ...state,
        event: { ...state.event, [action.event]: Boolean(action.value) },
      };
    }

    case "END_DRAW_PHASE": {
      const player = action.player ?? state.turn.player;
      if (player !== "player" && player !== "enemy") {
        throw new Error(`Invalid player "${player}" for ending the draw phase.`);
      }
      return {
        ...state,
        flags: { ...state.flags, isFirstTurn: false },
        turn: {
          ...state.turn,
          player,
          phase: "main",
        },
      };
    }

    default:
      throw new Error(`Unknown game action "${action.type}".`);
  }
}
