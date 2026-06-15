function exercicio36() {
    alert("Maior e Menor valor positivo inserido");

    let numero;
    let maior = -Infinity;
    let menor = +Infinity;

    do {
        numero = Number(prompt("Digite um valor: "));

        if (numero > -1) {
            if (maior < numero) {
                maior = numero;
            }
            if (menor > numero) {
                menor = numero;
            }
        }

    } while (numero > -1)

    if (maior == -Infinity && menor == +Infinity) {
        alert("ERRO: Nenhum número positivo foi inserido!");
    } else {
        alert(`O maior valor é ${maior}\nO menor valor é ${menor}`);
    }
}

