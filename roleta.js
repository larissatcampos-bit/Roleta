console.log("JavaScript conectado!");

let botao = document.getElementById("girar");

let numerosDisponiveis = [];

let limiteAnterior = 0;

botao.addEventListener("click", function() {

    let limite = Number(document.getElementById("limite").value);

    let resultado = document.getElementById("numeroSorteado");

    if (limite < 1 || !Number.isInteger(limite)) {
    alert("Digite um número inteiro maior que zero!");
    return;
}

    if (limite !== limiteAnterior) {

    numerosDisponiveis = [];

    for (let i = 1; i <= limite; i++) {
        numerosDisponiveis.push(i);
    }

    limiteAnterior = limite;
}

if (numerosDisponiveis.length === 0) {
    resultado.textContent = "Todos os números foram sorteados!";
    return;
}

    let indice = Math.floor(Math.random() * numerosDisponiveis.length);

let numeroSorteado = numerosDisponiveis[indice];

numerosDisponiveis.splice(indice, 1);

   
    resultado.textContent = numeroSorteado;

    console.log(limite);

});


