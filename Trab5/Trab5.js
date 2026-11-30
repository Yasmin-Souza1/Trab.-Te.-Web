const palavras = ["TERMO", "LIVRO", "PEDRA","CHAVE", "FESTA", "MUNDO", "PORTA", "NOITE"];
const palavraSecreta = palavras[Math.floor(Math.random()* palavras.length)];

let tentativaAtual = 0;
let jogoEncerrado = false;

const tabuleiro = document.getElementById("tabuleiro");
const inputPalpite = document.getElementById("palpite");
const botaoEnviar = document.getElementById("btn-enviar");
const mensagem = document.getElementById("mensagem");

for (let linha = 0; linha < 6; linha++){
    const divLinha = document.createElement("div");
    divLinha.classList.add("linha");

    for(let coluna = 0; coluna < 5; coluna++){
    const quadradinho = document.createElement("div");
    quadradinho.classList.add("letra");
    divLinha.appendChild(quadradinho);
}
tabuleiro.appendChild(divLinha);
}

botaoEnviar.addEventListener("click", function(){
    if(jogoEncerrado) return;
    const chute = inputPalpite.value.toUpperCase().trim();

    if (chute.length !== 5) {
        mensagem.textContent = "Digite uma palavra com exatamente 5 letras!";
        return;
    }

    mensagem.textContent = "";

    // Pega a linha atual e os 5 quadradinhos dela
    const linhas = document.querySelectorAll(".linha");
    const quadradinhos = linhas[tentativaAtual].querySelectorAll(".letra");

    // Preenche cada quadradinho com a letra e pinta conforme a regra
    for (let i = 0; i < 5; i++) {
        const letraChute = chute[i];
        quadradinhos[i].textContent = letraChute;

        if (letraChute === palavraSecreta[i]) {
            quadradinhos[i].classList.add("certa");        // Verde
        } else if (palavraSecreta.includes(letraChute)) {
            quadradinhos[i].classList.add("lugar-errado"); // Amarelo
        } else {
            quadradinhos[i].classList.add("errada");       // Cinza
        }
    }

    // Verifica vitória ou fim das 6 tentativas
    if (chute === palavraSecreta) {
        mensagem.textContent = "Parabéns! Você acertou a palavra!";
        jogoEncerrado = true;
    } else {
        tentativaAtual++;
        if (tentativaAtual === 6) {
            mensagem.textContent = "Fim de jogo! A palavra era: " + palavraSecreta;
            jogoEncerrado = true;
        }
    }

    inputPalpite.value = "";
})