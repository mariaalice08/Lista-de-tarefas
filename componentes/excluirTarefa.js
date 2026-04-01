const BotaoExcluir = () => {
    const botaoExcluir = document.createElement('button');
    botaoExcluir.classList.add('delete-button');
    botaoExcluir.innerText = 'excluir'

    botaoExcluir.addEventListener('click', deletarTarefa)

    return botaoExcluir
}

const deletarTarefa = (evento) => {
    const botaoExcluir = evento.target;
    const tarefaCompleta = botaoExcluir.parentElement;

    tarefaCompleta.remove();
}

export default BotaoExcluir