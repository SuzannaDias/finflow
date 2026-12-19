// Lista de transações. Começa vazia e é preenchida com os dados da API
let transacoes = [];

// Carrega as transações da API (chamar uma vez quando a página abrir)
async function iniciarTransacoes() {
    transacoes = await carregarTransacoes();
}

// Cria e adiciona uma nova transação
async function adicionarTransacao(descricao, valor, categoria, tipo) {
    const novaTransacao = {
        descricao: descricao,
        valor: valor,
        categoria: categoria,
        tipo: tipo,
        data: new Date().toLocaleDateString("pt-BR")
    };

    const transacaoSalva = await criarTransacaoApi(novaTransacao);
    transacoes.push(transacaoSalva);
}

// Exclui uma transação pelo id
async function excluirTransacao(id) {
    await excluirTransacaoApi(id);

    transacoes = transacoes.filter(function (transacao) {
        return transacao.id !== id;
    });
}

// Edita uma transação existente, encontrando ela pelo id
async function editarTransacao(id, dadosNovos) {
    const indice = transacoes.findIndex(function (transacao) {
        return transacao.id === id;
    });

    // Se não achou nenhuma transação com esse id, não faz nada
    if (indice === -1) {
        return;
    }

    // Troca os dados, mas mantém a data original
    const transacaoAtualizada = {
        descricao: dadosNovos.descricao,
        valor: dadosNovos.valor,
        categoria: dadosNovos.categoria,
        tipo: dadosNovos.tipo,
        data: transacoes[indice].data
    };

    transacoes[indice] = await atualizarTransacaoApi(id, transacaoAtualizada);
}


// Calcula saldo, total de receitas e total de despesas
function calcularTotais() {
    let totalReceitas = 0;
    let totalDespesas = 0;

    transacoes.forEach(function (transacao) {
        if (transacao.tipo === "income") {
            totalReceitas += transacao.valor;
        } else {
            totalDespesas += transacao.valor;
        }
    });

    const saldo = totalReceitas - totalDespesas;

    return {
        saldo: saldo,
        receitas: totalReceitas,
        despesas: totalDespesas
    };
}

// Soma as despesas agrupadas por categoria
function calcularTotalPorCategoria() {
    const totalPorCategoria = {
        alimentacao: 0,
        transporte: 0,
        lazer: 0,
        casa: 0,
        outros: 0
    };

    transacoes.forEach(function (transacao) {
        if (
            transacao.tipo === "expense" &&
            totalPorCategoria.hasOwnProperty(transacao.categoria)
        ) {
            totalPorCategoria[transacao.categoria] += transacao.valor;
        }
    });

    return totalPorCategoria;
}