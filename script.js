const form = document.getElementById('form-vendas');
const tabelaBody = document.getElementById('tabela-vendas').getElementsByTagName('tbody')[0];
const quantidadeVendas = document.getElementById('quantidade-vendas');

const vetorVendas = [];

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const dadosForm = new FormData(form);
    const dados = Object.fromEntries(dadosForm);
    cadastrarVenda(dados);
})

function cadastrarVenda(dados) {
    // Inserção do objeto venda no vetor

    const desconto = 0.1;
    valorVenda = parseFloat(dados.valorVenda);
    const valorComDesconto = valorVenda * (1 - desconto);

    const venda = {
        id: vetorVendas.length + 1,
        nomeVendedor: dados.nomeVendedor,
        valorVenda,
        desconto: desconto,
        valorComDesconto: `R$ ${valorComDesconto.toFixed(2)}`
    }

    vetorVendas.push(venda);
    exibirVendas(venda);
    form.reset();
    form.nomeVendedor.focus();
}

function exibirVendas() {
    const semDados = document.querySelector('.semDados');
    if (semDados) {
        semDados.remove();
    }

    const classes = ['leftName', 'centerName', 'rightName'];
    const linha = document.createElement('tr');
    tabelaBody.innerHTML = '';

    Object.values(vetorVendas).forEach((valor) => {
        // Inserção de nova linha para cada venda registrada no vetor
        const novaLinha = tabelaBody.insertRow();

        let idCell = novaLinha.insertCell();
        let nomeVendedorCell = novaLinha.insertCell();
        let valorVendaCell = novaLinha.insertCell();
        let descontoCell = novaLinha.insertCell();
        let valorComDescontoCell = novaLinha.insertCell();
        let acoesCell = novaLinha.insertCell();

        // Setando valores nas variáveis de cada célula
        idCell.textContent = valor.id;
        nomeVendedorCell.textContent = valor.nomeVendedor;
        valorVendaCell.textContent = `R$ ${valor.valorVenda.toFixed(2)}`;
        descontoCell.textContent = (valor.desconto * 100).toFixed(0) + "%";
        valorComDescontoCell.textContent = valor.valorComDesconto;

        // Setando botão remover para cada linha da tabela
        const botaoRemover = document.createElement('button');
        botaoRemover.textContent = 'Remover';
        botaoRemover.id = 'remove-button';
        botaoRemover.addEventListener('click', () => {
            removerVenda(valor.id);
        })
        acoesCell.append(botaoRemover);

        // Setando classes para estilização de cada célula
        idCell.className = classes[0];
        nomeVendedorCell.className = classes[0];
        valorVendaCell.className = classes[2];
        descontoCell.className = classes[2];
        valorComDescontoCell.className = classes[2];
        acoesCell.className = classes[1];
    });

    tabelaBody.appendChild(linha);
    quantidadeVendas.innerHTML = vetorVendas.length;
}

function removerVenda(id) {
    message = "Tem certeza que deseja remover esta venda? Esta ação não pode ser desfeita."

    if (confirm(message)) {
        // Encontrar a venda pelo ID passado para remover na tabela
        const venda = vetorVendas.find(venda => venda.id === id);
        if (venda) {
            const index = vetorVendas.indexOf(venda);
            vetorVendas.splice(index, 1);
            exibirVendas();
        }

        if (vetorVendas.length === 0) {
            mostrarTextoTabelaVazia();
        }
    }

}

function limparTabela() {
    // Limpando a tabela e o vetor de vendas
    vetorVendas = [];

    mostrarTextoTabelaVazia();
    quantidadeVendas.innerHTML = vetorVendas.length;
}

function mostrarTextoTabelaVazia() {
    // Mostrando a mensagem de que não há vendas registradas que foi removida na primeira inserção
    tabelaBody.removeChild(tabelaBody.lastChild);
    tabelaBody.innerHTML = `
    <tr class="semDados">
      <td class="leftName" colspan="6">
        Não há vendas registradas
      </td>
    </tr>
  `;
}