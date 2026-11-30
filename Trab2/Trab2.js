
const Usuario = document.getElementById("usuario");
const Senha = document.getElementById("senha");
const botaoEntrar = document.getElementById("btn-entrar");
const Mensagem = document.getElementById("mensagem");

botaoEntrar.addEventListener("click", function(){

    const usuarioDigitado = Usuario.value;
    const senhaDigitada = Senha.value;

    if (usuarioDigitado === "admin" && senhaDigitada === "bcc1234"){
        Mensagem.textContent = "Bem-vindo, admin";
        Mensagem.className = "sucesso"
    } else {
        Mensagem.textContent = "Usuário ou senha incorretos"
        Mensagem.className = "erro"
    }

})