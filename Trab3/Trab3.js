const botaoCalcular = document.getElementById("btn-calcular");
const resultado = document.getElementById("resultado");

botaoCalcular.addEventListener("click", function(){
 
    const n1 = Number(document.getElementById("primeironumero").value);
    const operador = document.getElementById("operador").value;
    const n2 = Number(document.getElementById("segundonumero").value);

    if(operador === "+"){
        resultado.textContent = "Resulatdo: " + (n1+n2);
    } else if(operador === "-"){
        resultado.textContent = "Resultado: " + (n1-n2);
    } else if(operador === "*"){
        resultado.textContent = "Resultado: " + (n1*n2);
    } else if(operador === "/"){
        if(n2 === 0){
            resultado.textContent = "Erro: não é possível dividir por zero.";
        } else{
            resultado.textContent = "Resultado: " + (n1/n2);
        }
    } else{
        resultado.textContent = "Operador inválido! Use +,-,* ou /";
    } 
});