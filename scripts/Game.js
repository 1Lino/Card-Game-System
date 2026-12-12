import {GameBoard} from '/scripts/UI/render_board.js';

// O tabuleiro é criado uma única vez aqui. Atualizações posteriores são feitas pelos
// renderizadores específicos de mão, campo e prompts.
const root = document.querySelector('.root');
root.innerHTML = GameBoard();