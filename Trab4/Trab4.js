const numeroSecreto = Math.floor(Math.random()*100) + 1;
const botaoChutar = document.getElementById("btn-chutar");
const Numerodig = document.getElementById("numerocolocado");
const dica = document.getElementById("dica");

botaoChutar.addEventListener("click", function(){
    const chute = Number(Numerodig.value);

    if(chute < 1 || chute > 100){
        dica.textContent = "Digite um número válido entre 1 e 100.";
        return;
    }

    if(chute === numeroSecreto) {
        dica.textContent = "Parabéns! Você acertou, o número era " + numeroSecreto + "!";
    } else if (chute < numeroSecreto){
        dica.textContent = "O número secreto é maior que " + chute + ".";
    } else{
        dica.textContent = "O número secreto é menor que " + chute + ".";
    }

    Numerodig.value = "";
});
