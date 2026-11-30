

const botaoAdicionar = document.getElementById("btn-adicionar");
const caixaItens = document.getElementById("caixa-itens");

let cont = 0;

botaoAdicionar.addEventListener("click", function(){

    cont++
    const novoItem = document.createElement("div");
    novoItem.textContent = "Item " + cont;
    caixaItens.appendChild(novoItem);

})