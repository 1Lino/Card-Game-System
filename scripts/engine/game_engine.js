// É nesse arquivo onde tudo deverá ser integrado. O estado do jogo será chamado aqui,
// bem como as animações, as fases e tudo o que concerne a atualização de estados.
// -Esta engine irá controlar as funções de fases, e as funções de fase irão controlar as de UI relacionadas a elas.
// -As funções de UI receberão o estado, segundo este fluxo: estado_inicial, UI_update, estado_novo, UI_update...
// -Eventos globais também serão controlados aqui. Tudo deverá ser controlado aqui, é como o centro de comando de validações.

import { drawPhase, mainPhase } from "/scripts/engine/game_phases.js";
import { store } from "/scripts/engine/game_store.js";
import { loadCardService } from "/scripts/services/card_loader.js";
import { handleMouseEvent } from "/scripts/actions/handle_events.js";

document.body.addEventListener("mouseover", (event) => {
  store.dispatch({ type: "SET_EVENT", event: "hover", value: true });
  handleMouseEvent(event, "mouseover");
});

document.body.addEventListener("mouseout", (event) => {
  store.dispatch({ type: "SET_EVENT", event: "hover", value: false });
  handleMouseEvent(event, "mouseout");
});

document.body.addEventListener("click", (event) => {
  store.dispatch({ type: "SET_EVENT", event: "click", value: true });
  handleMouseEvent(event, "click");
  store.dispatch({ type: "SET_EVENT", event: "click", value: false });
});

// ###################### CARREGAMENTO DE BASE ###########################
// O serviço compartilhado pode ser obtido pelos demais módulos via loadCardService.
// testes:
const cardService = await loadCardService();

// pra testar se o carregamento funcionou:
startGame(cardService);

function startGame(cardService) {
  const card = cardService.getByName("Dragão de Fogo"); // OK, está funcionando

  console.log(cardService.getDisplayData(card));
}

// ################################################## TESTES ################################################################
// As chamadas abaixo devem ser feitas na game_phases, em suas respectivas fases. As funções de fase serão testadas aqui por conveniência, uma após outra. Isto aqui poderia inclusive ser uma arquivo separado de testes.

// drawPhase (OK).
await drawPhase(); // isso aqui é só pra teste, pra ver se a função drawPhase tá funcionando, depois isso vai ser controlado por eventos globais, como clique em deck, fim de fase, etc.

// useCard (OK).
// store.dispatch({ type: "SUMMON_CARD", cardId: "4" });

//mainPhase ().
await mainPhase();

console.log("State after draw phase:", store.getState());
