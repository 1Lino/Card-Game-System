// todas as funções relacionadas às fases do jogo, como início de turno, fase principal, fase de ataque, fim de turno, etc., serão definidas aqui. A game_engine que irá usá-las, no entanto.
import { dispatchGameAction, getGameState } from "/scripts/app/game_api.js";

export async function drawPhase() {
  const initialState = getGameState();
  console.log("Received state for draw phase: ", initialState);

  // se for o primeiro turno do duelo, ambos os jogadores devem puxar os cards iniciais.
  if (initialState.flags.isFirstTurn) {
    dispatchGameAction({ type: "DRAW_CARDS", player: "enemy" });
    dispatchGameAction({ type: "DRAW_CARDS", player: "player" });
    const state = dispatchGameAction({
      type: "END_DRAW_PHASE",
      player: "player",
    });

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
    return getGameState();
  }

  // caso não seja o primeiro turno, apenas o jogador da vez puxa os cards.
  const player = initialState.turn.player;
  dispatchGameAction({ type: "DRAW_CARDS", player });
  dispatchGameAction({ type: "END_DRAW_PHASE" });
  const state = getGameState();
  return getGameState();
}

// TODO: implementar a mainPhase
// basicamente, o usuário deve ser capaz de usar um card.
export async function mainPhase() {
  const state = getGameState();
  // TODO: conectar as ações da fase principal aos eventos da interface.
  return state;
}

