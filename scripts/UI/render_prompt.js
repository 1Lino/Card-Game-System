export function showPromptOn(renderFunction) {
  const board = document.querySelector(".card-board");
  const boardDimensions = board.getBoundingClientRect();
  board.appendChild(renderFunction(boardDimensions)); // onde "renderFunction" é uma função que pode ser renderCardDetailsPrompt ou alguma outra função que renderiza prompts.
}

export function renderCardDetailsPromptOn(boardDimensions, context = {}) {
  const promptWidth = boardDimensions.width / 3;
  const promptHeight = boardDimensions.height / 3;
  const selectedCardInfo = context.cardService?.getById(context.selectedCardId);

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

  if (!selectedCardInfo) {
    return detailPromptBox;
  }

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

export function renderCardOptionsPromptAt(coordsAndDimensions, options = {}) {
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
  detailBtn.onclick = () =>
    showPromptOn((dimensions) =>
      renderCardDetailsPromptOn(dimensions, {
        cardService: options.cardService,
        selectedCardId: options.selectedCardId,
      }),
    );

  const summonBtn = document.createElement("button");
  summonBtn.className = "card-summon-btn";
  summonBtn.innerText = "Summon";
  summonBtn.onclick = () => options.onSummon?.(options.selectedCardId);

  detailPromptBox.appendChild(detailBtn);
  detailPromptBox.appendChild(summonBtn);

  console.log("prompt rendered upon click!");

  return detailPromptBox;
}
