function exercicio14() {
    alert("Identifica o maior e menor valor");

    let numeros = [], menor, maior;

    for (let contador = 0; contador < 5; contador++) {
        numeros[contador] = Number(prompt("Digite um valor: "));

        if (contador == 0) {
            menor = numeros[contador];
            maior = numeros[contador];
        }

        if (numeros[contador] < menor) {
            menor = numeros[contador];
        }

        if (numeros[contador] > maior) {
            maior = numeros[contador];
        }
    }

    alert(`O maior valor inserido é: ${maior}\nO menor valor inserido é: ${menor}`);
}