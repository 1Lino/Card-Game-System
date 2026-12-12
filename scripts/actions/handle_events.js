import { dispatchGameAction, getGameState } from "/scripts/app/game_api.js";
import { removePreviousOptionsPrompts } from "../UI/render_prompt.js";

// Traduz eventos reais do DOM em seleções e flags do estado do jogo.
// Os data-* dos elementos definem o proprietário, componente e situação do card.
export function handleMouseEvent(eventObject, event) {
  const node = eventObject.target;
  if (!node?.dataset?.hoverable) return;

  switch (event) {
    case "mouseover":
      hoverAnimation(node, true);
      break;
    case "mouseout":
      hoverAnimation(node, false);
      break;
    case "click":
      onMouseClick(node);
      break;
    default:
      break;
  }
}

function hoverAnimation(node, isHovered) {
  if (isHovered) node.classList.add("onHover");
  else node.classList.remove("onHover");
}

// A seleção de alvos deverá considerar regras próprias na fase de batalha.
function onMouseClick(node) {
  // teste
  document
    .querySelectorAll('[data-hoverable][data-component="card"]')
    .forEach((el) => {
      el.innerHTML = "Card";
    });

  // se o card clicado for do jogador e for um card da mão, então:
  if (
    node.dataset.owner === "player" &&
    node.dataset.component === "card" &&
    node.dataset.state === "in-hand"
  ) {
    node.innerHTML = `Card Id: ${node.dataset.index}`;
    dispatchGameAction({ type: "SELECT_CARD", cardId: node.dataset.index });

    console.log("-----------------------");
    console.log(`Clicked on card with id of ${node.dataset.index}.`);
    console.log(`Is selected: ${getGameState().event.click}.`);
  }

  // se tiver no campo:
  else if (
    node.dataset.owner === "player" &&
    node.dataset.component === "card" &&
    node.dataset.state === "in-field"
  ) {
    node.innerHTML = `Card Id: ${node.dataset.index}`;
    dispatchGameAction({ type: "SELECT_CARD", cardId: node.dataset.index });

    console.log("-----------------------");
    console.log(`Clicked on card with id of ${node.dataset.index}.`);
    console.log(`Is selected: ${getGameState().event.click}.`);
  }

  // se o jogador clicar em qualquer coisa que não seja seu ou que não esteja em sua mão, remove os prompts de detalhe de card que
  // porventura estejam ativos.
  if (node.dataset.owner !== "player" || node.dataset.state !== "in-hand") {
    removePreviousOptionsPrompts();
  }
}
