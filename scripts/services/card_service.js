// Interface de consulta dos dados dos cards. Componentes de UI não devem ler diretamente
// o JSON: esta camada permite trocar a fonte de dados sem alterar os consumidores.
export class CardService {
  constructor(cards) {
    this.cards = cards;
  }

  // Retorna todos os cards:
  getAll() {
    return [...this.cards];
  }

  // Busca um card pelo seu nome:
  getByName(name) {
    return (
      this.cards.find(
        (card) => card.nome.toLowerCase() === name.toLowerCase(),
      ) || null
    );
  }

  // Busca um card pelo índice:
  getByIndex(index) {
    return this.cards[index] || null;
  }

  // Retorna somente os dados necessários para exibição
  getDisplayData(card) {
    if (!card) return null;

    return {
      id: card.id,
      nome: card.nome,
      descricao: card.descricao,
      atk: card.atk,
      def: card.def,
      atributo: card.atributo,
      tipo: card.tipo,
    };
  }

  // Filtros:
  getById(id) {
    const normalizedId = String(id);
    return (
      this.cards.find((card) => String(card.id) === normalizedId) || null
    );
  }

  getByAttribute(attribute) {
    return this.cards.filter((card) => card.atributo === attribute);
  }

  getByType(type) {
    return this.cards.filter((card) => card.tipo === type);
  }

  getCount() {
    return this.cards.length;
  }
}
