import { drawPhase, mainPhase } from "/scripts/engine/game_phases.js";
import { dispatchGameAction, getGameState } from "/scripts/app/game_api.js";
import { loadCardService } from "/scripts/services/card_loader.js";
import { handleMouseEvent } from "/scripts/actions/handle_events.js";

// Centraliza os eventos de ponteiro da página. O handler específico decide quais
// elementos possuem hover, seleção ou clique válido a partir dos seus data-*.
export function attachGameEvents() {
  document.body.addEventListener("mouseover", (event) => {
    dispatchGameAction({ type: "SET_EVENT", event: "hover", value: true });
    handleMouseEvent(event, "mouseover");
  });

  document.body.addEventListener("mouseout", (event) => {
    dispatchGameAction({ type: "SET_EVENT", event: "hover", value: false });
    handleMouseEvent(event, "mouseout");
  });

  document.body.addEventListener("click", (event) => {
    dispatchGameAction({ type: "SET_EVENT", event: "click", value: true });
    handleMouseEvent(event, "click");
    dispatchGameAction({ type: "SET_EVENT", event: "click", value: false });
  });
}

// Inicializa os serviços e executa as fases iniciais da partida.
// Esta função aguarda o carregamento dos dados antes de permitir a primeira interação.
export async function startGame() {
  const cardService = await loadCardService();
  const card = cardService.getByName("Dragão de Fogo");
  console.log(cardService.getDisplayData(card));

  await drawPhase();
  await mainPhase();

  console.log("State after draw phase:", getGameState());
  return getGameState();
}
