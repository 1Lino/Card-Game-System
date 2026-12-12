import { CardService } from "/scripts/services/card_service.js";

let cardServicePromise;

// Carrega o JSON uma única vez e reutiliza a instância resultante para toda a aplicação.
export function loadCardService() {
  if (!cardServicePromise) {
    cardServicePromise = createCardService().catch((error) => {
      cardServicePromise = null;
      throw error;
    });
  }

  return cardServicePromise;
}

async function createCardService() {
  const cardsUrl = new URL("../../Data/cards.json", import.meta.url);
  const response = await fetch(cardsUrl);

  if (!response.ok) {
    throw new Error(`Não foi possível carregar os cards: ${response.status}`);
  }

  const data = await response.json();

  if (!data || !Array.isArray(data.cards)) {
    throw new Error("O arquivo de cards possui um formato inválido.");
  }

  return new CardService(data.cards);
}
