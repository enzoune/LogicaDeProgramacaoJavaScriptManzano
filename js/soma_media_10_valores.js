function exercicio26() {
    alert("Lê 10 valores, calcula soma e média");

    let numero;
    let contador = 0;
    let soma = 0;

    while (contador < 10) {
        numero = Number(prompt("Digite um número"));
        soma += numero;
        contador++;
    }

    let media = soma/10;

    alert(`A soma dos valores inseridos é: ${soma}\nA média dos valores inseridos: ${media}`);
}