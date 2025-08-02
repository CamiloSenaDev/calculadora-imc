
function calcularImc(){
    //entrada

let pesoAtual = document.getElementById("peso").value;
let alturaAtual = document.getElementById("altura").value;

    //processamento
let alturaQuadrado = Number(alturaAtual * alturaAtual);
let calcularImc = Number(pesoAtual / alturaQuadrado);
let arredondado = Math.round(calcularImc);

    //saida
document.getElementById("resultado").textContent = "Seu IMC é(Arredondado): " + Math.round(calcularImc);
}