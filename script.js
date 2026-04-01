

let listaArray = JSON.parse(localStorage.getItem("ListaArray")) || [];

const nome= document.getElementById('username');
const senha= document.getElementById('password');
const btnEntrar= document.getElementById('login-btn');
const btnAdicionar= document.getElementById('btnAdicionar');
const formLogin= document.getElementById('form-login');

const mensagemBemVindo= document.getElementById('welcome-message');
const tituloBemVindo= document.getElementById('user-welcome');
const btnSair= document.getElementById('logout-btn');

const atualizarLogin = () => {
    const user = localStorage.getItem("user");

    if (user) {
        formLogin.style.display = 'none';
        mensagemBemVindo.style.display = 'block';

        tituloBemVindo.innerHTML = `Bem vindo, ${user}`;
    } else {
        formLogin.style.display = 'block';
        mensagemBemVindo.style.display = 'none';
    }
}
btnEntrar.addEventListener('click', () => {
    const nomeUsuario = nome.value.trim();
    const senhaUsuario = senha.value.trim();

    if (nomeUsuario && senhaUsuario) {
        localStorage.setItem("user", nomeUsuario); 

        formLogin.style.display = 'none';
        mensagemBemVindo.style.display = 'block';

        tituloBemVindo.innerHTML = `Bem vindo, ${nomeUsuario}`;
    }
        
    nome.value = "";
    senha.value = "";
});

    console.log('o botão clicou');

btnSair.addEventListener('click', () => {
    localStorage.removeItem("user"); 

    formLogin.style.display = 'block';
    mensagemBemVindo.style.display = 'none';

      
});
atualizarLogin();

const novoItem = document.getElementById('btnAdicionar');
const lista = document.getElementById('lista');

// Deletar itens da lista
const BotaoDeletar = (produto) => {
    const botaoDeletar = document.createElement('button');
    botaoDeletar.classList.add('delete-button');
    botaoDeletar.innerText = '🗑️';

    botaoDeletar.addEventListener('click', () => deletarItem(botaoDeletar, produto));

    return botaoDeletar; 
}

const deletarItem = (botaoDeletar, produto) => {
    const itemDeletado = botaoDeletar.parentElement;

    const indice= listaArray.findIndex(p => p.nome === produto.nome && p.preco === produto.preco);
    if (indice > -1) {
        listaArray.splice(indice, 1);
    }

    itemDeletado.remove();
    atualizarItensNaTela();
}

// Maracar itens como feito


const BotaoComprado= () => {
    const botaoComprado= document.createElement('button');
    botaoComprado.classList.add('check-button');
    botaoComprado.innerHTML= '✅';
    
    botaoComprado.addEventListener('click', ComprarItem);

    return botaoComprado;
}

const ComprarItem= (evento) => {
    const BotaoComprado= evento.target;
    const itemComprado= BotaoComprado.parentElement;
    itemComprado.classList.toggle('concluida');


}

const atualizarItensNaTela = () => {
    localStorage.setItem("ListaArray", JSON.stringify(listaArray));
    lista.innerHTML = '';
    listaArray.forEach(produto => {
       const elementoProduto= adicionarItemNaTela(produto);
        lista.append(elementoProduto);
    });
}

const adicionarItemNaTela = (produto) => {

    const item = document.createElement('li');
    item.classList.add('task');

    const texto = document.createElement('p');
    texto.classList.add('content');
    texto.innerText = produto.nome;

    const precoFormatado = document.createElement('span');
    precoFormatado.innerText = `R$ ${produto.preco.toFixed(2).replace('.', ',')}`;
    const novoItem = `${produto.nome} - R$ ${produto.preco.toFixed(2).replace('.', ',')}`;
    item.append(novoItem);
  
    item.appendChild(BotaoDeletar(produto));
    item.appendChild(BotaoComprado(produto));

    return(item);
}


const adicionarItem = (evento) => {
    evento.preventDefault();

    const input = document.getElementById('inputTarefa');
    const precoInput = document.getElementById('inputPreco');

    const nome = input.value.trim();
    const preco = precoInput.value.trim();

    if (!nome || !preco) return;

    const produto = {
        nome: nome,
        preco: Number(preco)
    };

    listaArray.push(produto);

    const elementoProduto= adicionarItemNaTela(produto);
    lista.append(elementoProduto);
   
    atualizarItensNaTela();
    
    input.value = "";
    precoInput.value = "";
};


atualizarItensNaTela();

novoItem.addEventListener('click', adicionarItem);

const BotaoEditar = () => {
    const botaoEditar = document.createElement('button');
    botaoEditar.classList.add('edit-button');
    botaoEditar.innerHTML = '✏️';
   botaoEditar.addEventListener('click', () => EditarItem(botaoEditar, valor));
    return botaoEditar;
};
 const editar= (botaoEditar, valor) => {
    const novaDescricao = prompt('Digite a nova descrição do item:');

    if (novaDescricao || !novaDescricao.trim()) {
        return;
    }

    const tarefaNoArray = listaArray.find(tarefa => tarefa.nome === valor);
    tarefaNoArray.nome = novaDescricao.trim();

    valor.descricao= novaDescricao.trim();

    const texto = botaoEditar.parentElement.querySelector('.content');
    texto.innerText = novaDescricao.trim();

    atualizarItensNaTela();
}
    


window.addEventListener("storage", () => {
    listaArray = JSON.parse(localStorage.getItem("ListaArray")) || [];
    adicionarItemNaTela();
});