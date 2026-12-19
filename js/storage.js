
// Este arquivo cuida só de salvar e carregar as transações no navegador (localStorage)
const API_URL = "http://localhost:8080/transactions";

// "25/11/2026" -> "2026-11-25" (formato que a API espera)
function dataParaApi(dataBR) {
    const partes = dataBR.split("/");
    return partes[2] + "-" + partes[1] + "-" + partes[0];
}

// "2026-11-25" -> "25/11/2026" (formato que o front usa)
function dataDaApi(dataISO) {
    const partes = dataISO.split("-");
    return partes[2] + "/" + partes[1] + "/" + partes[0];
}

// Transforma uma transação do front no formato da API
function paraApi(transacao) {
    return {
        description: transacao.descricao,
        amount: transacao.valor,
        category: transacao.categoria,
        type: transacao.tipo.toUpperCase(),
        date: dataParaApi(transacao.data)
    };
}

// Transforma uma transação da API no formato do front
function doApi(transacao) {
    return {
        id: transacao.id,
        descricao: transacao.description,
        valor: transacao.amount,
        categoria: transacao.category,
        tipo: transacao.type.toLowerCase(),
        data: dataDaApi(transacao.date)
    };
}

// Busca todas as transações
async function carregarTransacoes() {
    const resposta = await fetch(API_URL);

    if (!resposta.ok) {
        throw new Error("Não foi possível carregar as transações");
    }

    const lista = await resposta.json();
    return lista.map(doApi);
}

// Cria uma transação e devolve a versão salva (já com id)
async function criarTransacaoApi(transacao) {
    const resposta = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paraApi(transacao))
    });

    if (!resposta.ok) {
        throw new Error("Não foi possível salvar a transação");
    }

    return doApi(await resposta.json());
}

// Atualiza uma transação existente
async function atualizarTransacaoApi(id, transacao) {
    const resposta = await fetch(API_URL + "/" + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paraApi(transacao))
    });

    if (!resposta.ok) {
        throw new Error("Não foi possível atualizar a transação");
    }

    return doApi(await resposta.json());

// Exclui uma transação
async function excluirTransacaoApi(id) {
    const resposta = await fetch(API_URL + "/" + id, { method: "DELETE" });

    if (!resposta.ok) {
        throw new Error("Não foi possível excluir a transação");
    }}}
