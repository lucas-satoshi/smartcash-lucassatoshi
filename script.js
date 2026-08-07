const form = document.getElementById("transaction-form");
const descricao = document.getElementById("desc");
const valor = document.getElementById("amount");
const lista = document.getElementById("transaction-list");

// 1. Carrega os dados salvos ou inicia um array vazio
let transacoes = JSON.parse(localStorage.getItem("transacoes")) || [];

// Função de inicialização da página
function init() {
    lista.innerHTML = "";
    transacoes.forEach(addTransacaoDOM);
    atualizarResumo();
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (descricao.value.trim() === "" || valor.value === "") {
        alert("Preencha todos os campos!");
        return;
    }

    const tipo = document.querySelector("input[name='type']:checked").value;

    // 2. Geração de um ID único para garantir a exclusão correta
    const transacao = {
        id: crypto.randomUUID(), 
        descricao: descricao.value,
        valor: Number(valor.value),
        tipo: tipo
    };

    transacoes.push(transacao);
    salvarTransacoes();
    addTransacaoDOM(transacao);
    atualizarResumo();

    form.reset();
});

// 3. Centraliza a criação do DOM e ajusta a exclusão pelo ID
function addTransacaoDOM(transacao) {
    const item = document.createElement("li");
    item.classList.add("transaction-item", transacao.tipo);

    item.innerHTML = `
        <span>${transacao.descricao}</span>
        <span>R$ ${transacao.valor.toFixed(2)}</span>
        <button class="delete-btn" onclick="removerTransacao('${transacao.id}')">X</button>
    `;

    lista.appendChild(item);
}

// Função isolada para remover via ID
function removerTransacao(id) {
    transacoes = transacoes.filter(transacao => transacao.id !== id);
    salvarTransacoes();
    init(); // Re-renderiza a lista e atualiza totais
}

// 4. Refatoração usando filter e reduce
function atualizarResumo() {
    const entradas = transacoes
        .filter(item => item.tipo === "income")
        .reduce((acc, item) => acc + item.valor, 0);

    const saidas = transacoes
        .filter(item => item.tipo === "expense")
        .reduce((acc, item) => acc + item.valor, 0);

    const saldo = entradas - saidas;

    document.getElementById("total-income").textContent = "R$ " + entradas.toFixed(2);
    document.getElementById("total-expense").textContent = "R$ " + saidas.toFixed(2);
    document.getElementById("total-balance").textContent = "R$ " + saldo.toFixed(2);
}

function salvarTransacoes() {
    localStorage.setItem("transacoes", JSON.stringify(transacoes));
}

// Inicia a aplicação populando a tela
init();