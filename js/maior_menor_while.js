function exercicio29() {
    alert("Maior e Menor valor");

    let numero = 0;
    let maior = -Infinity; // Qualquer valor será maior que -infiinito
    let menor = Infinity; // Qualquer valor será menor que infinito
    let validacao = 0;

    while (numero > -1) {
        numero = Number(prompt("Digite um número: "));

        if (numero < 0 || numero == null) {
            break;
        }

        if (menor > numero) {
            menor = numero;
        }

        if (maior < numero) {
            maior = numero;
        }

        validacao++;
    }

    if (validacao > 0) {
        alert(`Menor valor: ${menor}\nMaior valor: ${maior}`);
    } else {
        alert("Valor positivo não informado");
    }
    
}