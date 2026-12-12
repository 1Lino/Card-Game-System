import { getGameState } from "/scripts/engine/game_state.js";

// Puxa para a mão a quantidade definida pelo estado de ações. A operação valida o
// jogador e retorna o mesmo estado quando não há cards suficientes ou nenhuma compra disponível.
export function drawCard(state_obj, player = undefined){
    const state = getGameState(state_obj);
    const currentPlayer = player ?? state.turn.player;

    if (currentPlayer !== "player" && currentPlayer !== "enemy") {
        throw new Error(`Invalid player "${currentPlayer}" for drawing cards.`);
    }

    const playerHasCardsInDeck = state?.[currentPlayer]?.deck?.length > 0;
    const deckAmount = state?.[currentPlayer]?.deck?.length || 0;
    const amountToDraw = state[currentPlayer].actions.drawsRemaining;

    if (!playerHasCardsInDeck || amountToDraw > deckAmount) return state;

    for (let i = 0; i < amountToDraw; i++){
        state[currentPlayer].hand.push(state[currentPlayer].deck.pop());
    }
    state[currentPlayer].actions.drawsRemaining = 0;

    return {...state};
}
