import { gameReducer } from "/scripts/engine/game_reducer.js";
import { getGameState } from "/scripts/engine/game_state.js";

let state = getGameState();
const listeners = new Set();

// Store central da partida. A referência de estado só é substituída pelo reducer;
// a UI recebe cópias para leitura e os módulos alteram o jogo através de dispatch.
export const store = Object.freeze({
  getState() {
    return getGameState(state);
  },

  dispatch(action) {
    if (!action || typeof action.type !== "string") {
      throw new TypeError("A game action with a string type is required.");
    }

    const nextState = gameReducer(state, action);
    if (nextState !== state) {
      const previousState = state;
      state = nextState;
      listeners.forEach((listener) =>
        listener(getGameState(state), action, getGameState(previousState)),
      );
    }
    return getGameState(state);
  },

  subscribe(listener) {
    if (typeof listener !== "function") {
      throw new TypeError("A store listener must be a function.");
    }

    listeners.add(listener);
    return () => listeners.delete(listener);
  },
});
