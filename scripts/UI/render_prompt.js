import { removePreviousOptionsPrompts } from "/scripts/UI/render_hand.js"; // NOTA: importação temporária, enquanto removePreviousOptionsPrompts não vem para cá.
import { store } from "/scripts/engine/game_store.js";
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
  const selectedCardId = store.getState().selection.selectedPlayerCardId;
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
