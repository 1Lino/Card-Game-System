// todas as funções relacionadas às fases do jogo, como início de turno, fase principal, fase de ataque, fim de turno, etc., serão definidas aqui. A game_engine que irá usá-las, no entanto.
import { updateHandUI } from "/scripts/UI/render_hand.js";
import { store } from "/scripts/engine/game_store.js";

export async function drawPhase() {
  const initialState = store.getState();
  console.log("Received state for draw phase: ", initialState);

  // se for o primeiro turno do duelo, ambos os jogadores devem puxar os cards iniciais.
  if (initialState.flags.isFirstTurn) {
    const enemyDraws = initialState.enemy.actions.drawsRemaining;
    const playerDraws = initialState.player.actions.drawsRemaining;
    store.dispatch({ type: "DRAW_CARDS", player: "enemy" });
    store.dispatch({ type: "DRAW_CARDS", player: "player" });
    const state = store.dispatch({
      type: "END_DRAW_PHASE",
      player: "player",
    });

    // Atualiza a UI da mão do inimigo, executando animação e renderização de cards.
    await updateHandUI(createHandRenderState(state, "enemy", enemyDraws));

    // Atualiza a UI da mão do jogador, executando animação e renderização de cards.
    await updateHandUI(createHandRenderState(state, "player", playerDraws));

    console.log("Draw phase ended!");
    console.group("Returned state for main phase:");
    console.log("Game state:", state);
    console.log(`Current player: ${state.turn.player}`);
    console.log(`Current turn: ${state.turn.count}`);
    console.log(`Current phase: ${state.turn.phase}`);
    console.log(
      `Can summon: ${state[state.turn.player].actions.normalSummonsRemaining} card(s)`,
    );
    console.groupEnd();

    // e então retorna o resultado final do estado: mão do jogador e mão do inimigo atualizadas.
    // esse novo estado será usado para as próximas fases do turno.
    return store.getState();
  }

  // caso não seja o primeiro turno, apenas o jogador da vez puxa os cards.
  const player = initialState.turn.player;
  const drawsRemaining = initialState[player].actions.drawsRemaining;
  store.dispatch({ type: "DRAW_CARDS", player });
  store.dispatch({ type: "END_DRAW_PHASE" });
  const state = store.getState();
  await updateHandUI(createHandRenderState(state, player, drawsRemaining));

  return store.getState();
}

// TODO: implementar a mainPhase
// basicamente, o usuário deve ser capaz de usar um card.
export async function mainPhase() {
  const state = store.getState();
  // TODO: conectar as ações da fase principal aos eventos da interface.
  return state;
}

function createHandRenderState(state, player, drawsRemaining) {
  return {
    ...state,
    turn: { ...state.turn, player },
    [player]: {
      ...state[player],
      actions: { ...state[player].actions, drawsRemaining },
    },
  };
}
