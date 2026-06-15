function exercicio16() {
    alert("Apresenta valor caso não seja maior que três");

    let numero = Number(prompt("Digite um número: "));

    if (numero > 3) {
        alert("ERRO: Valor maior que 3");
    } else {
        alert(numero);
    }
}