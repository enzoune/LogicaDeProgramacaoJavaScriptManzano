function exercicio15() {
    alert("Faixa de valor permitida: 1 a 9");

    let numero = Number(prompt("Digite um número: "));

    if (numero > 0 && numero < 10) {
        alert("O número está dentro da faixa permitida");
    } else {
        alert("O número está fora da faixa permitida!");
    }
}