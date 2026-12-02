import { summonSelectedCard } from "/scripts/UI/render_hand.js"; // NOTA: importação temporária, enquanto removePreviousOptionsPrompts não vem para cá.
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

export function removePreviousOptionsPrompts() {
  document
    .querySelectorAll('[data-component="promptBox"]')
    .forEach((prompt) => {
      prompt.remove();
    });
}

export function renderCardOptionsPromptAt(coordsAndDimensions) {
  const { x, y, w, h, gap } = coordsAndDimensions;
  const PROMPT_DRAW_POS = 520;
  const customStyle = `
        width: ${w}px;
        height: ${h / 2}px;
        left: ${x}px;
        top: ${y - PROMPT_DRAW_POS - gap}px; 
        pointer-events: auto;
    `;

  removePreviousOptionsPrompts();

  const detailPromptBox = document.createElement("div");
  detailPromptBox.className = "promptBox";
  detailPromptBox.style = customStyle;
  detailPromptBox.dataset.component = "promptBox";

  const detailBtn = document.createElement("button");
  detailBtn.className = "card-detail-btn";
  detailBtn.innerText = "Description";
  detailBtn.onclick = () => showPromptOn(renderCardDetailsPromptOn);

  const summonBtn = document.createElement("button");
  summonBtn.className = "card-summon-btn";
  summonBtn.innerText = "Summon";
  summonBtn.onclick = () =>
    summonSelectedCard(store.getState().selection.selectedPlayerCardId);

  detailPromptBox.appendChild(detailBtn);
  detailPromptBox.appendChild(summonBtn);

  console.log("prompt rendered upon click!");

  return detailPromptBox;
}
