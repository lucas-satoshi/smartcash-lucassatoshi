const form = document.getElementById("transaction-form");
const descricao = document.getElementById("desc");
const valor = document.getElementById("amount");
const lista = document.getElementById("transaction-list");


let transacoes = [];


form.addEventListener("submit", function (event) {
    event.preventDefault();

    
    if (descricao.value.trim() === "" || valor.value === "") {
        alert("Preencha todos os campos!");
        return;
    }

    
    const tipo = document.querySelector("input[name='type']:checked").value;

   
    const transacao = {
        descricao: descricao.value,
        valor: Number(valor.value),
        tipo: tipo
    };


    transacoes.push(transacao);
    salvarTransacoes();
    atualizarResumo();

  
    const item = document.createElement("li");
    item.classList.add("transaction-item", tipo);

    item.innerHTML = `
        <span>${transacao.descricao}</span>
        <span>R$ ${transacao.valor.toFixed(2)}</span>
        <button class="delete-btn">X</button>
    `;

    lista.appendChild(item);


    const botaoExcluir = item.querySelector(".delete-btn");

    botaoExcluir.addEventListener("click", function () {

       
        const indice = transacoes.indexOf(transacao);

        if (indice > -1) {
            transacoes.splice(indice, 1);
            salvarTransacoes();
        }

      
        item.remove();
        atualizarResumo();

    });

   
    form.reset();
});


function atualizarResumo() {

    let entradas = 0;
    let saidas = 0;

    for (let i = 0; i < transacoes.length; i++) {

        if (transacoes[i].tipo === "income") {
            entradas += transacoes[i].valor;
        } 
        
        else {
            saidas += transacoes[i].valor;
        }

    }

    const saldo = entradas - saidas;

    document.getElementById("total-income").textContent = "R$ " + entradas.toFixed(2);
    document.getElementById("total-expense").textContent = "R$ " + saidas.toFixed(2);
    document.getElementById("total-balance").textContent = "R$ " + saldo.toFixed(2);
}

 function salvarTransacoes() {
     localStorage.setItem("transacoes", JSON.stringify(transacoes));
 }
