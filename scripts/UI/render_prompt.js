import { removePreviousOptionsPrompts } from "/scripts/UI/render_hand.js"; // NOTA: importação temporária, enquanto removePreviousOptionsPrompts não vem para cá.
import { getSelectedCardId } from "../engine/game_state.js";
import { loadCardService } from "/scripts/services/card_loader.js";

const cardService = await loadCardService(); // carrega o serviço que puxa as informações dos cards.

export function showPromptOn(renderFunction) {
  const board = document.querySelector(".card-board");
  const boardDimensions = board.getBoundingClientRect();
  board.appendChild(renderFunction(boardDimensions)); // onde "renderFunction" é uma função que pode ser renderCardDetailsPrompt ou alguma outra função que renderiza prompts.
}

export function renderCardDetailsPromptOn(boardDimensions) {
  const promptWidth = boardDimensions.width / 3;
  const promptHeight = boardDimensions.height / 3;
  const selectedCardId = getSelectedCardId();
  const selectedCardInfo = cardService.getByIndex(selectedCardId);

  const customStyle = `
        width: ${promptWidth}px;
        height: ${promptHeight}px;
        left: ${(boardDimensions.width - promptWidth) / 2}px;
        top: ${boardDimensions.height / 4}px; 
        pointer-events: auto;
        background-color: gray;
    `;

  //   removePreviousOptionsPrompts();
  console.log("Clicked on details... the prompt should show up now");

  const detailPromptBox = document.createElement("div");
  detailPromptBox.className = "promptBox";
  detailPromptBox.style = customStyle;
  detailPromptBox.dataset.component = "promptBox";

  // TODO 1: Nos detalhes do card, deve ser puxado o id do card, para que então a base de dados seja acessada por aquele id, via interface, para puxar os detalhes sobre o card. Deve ser criada uma interface só para isso, para que código de UI não acesse dados diretamente, mas apenas por meio de interfaces.
  detailPromptBox.innerHTML = `
        <h1>${selectedCardInfo.nome}</h1>
        <br />
        <p>[${selectedCardInfo.tipo}]</p>
        <p>${selectedCardInfo.descricao}</p>
        <br />
        <p style="color:red">ATK: ${selectedCardInfo.atk}</p>
        <p style="color:blue">DEF: ${selectedCardInfo.def}</p>
    `;

  console.log("prompt rendered upon click!");

  return detailPromptBox;
}
