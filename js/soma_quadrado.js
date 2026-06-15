function exercicio08() {
    alert("Soma dos quadrados dos valores lidos");

    let numero1 = Number(prompt("Digite o valor de A: "));
    let numero2 = Number(prompt("Digite o valor de B: "));
    let numero3 = Number(prompt("Digite o valor de C: "));

    let somaQuadrado = numero1**2 + numero2**2 + numero3**2;

    alert(`A soma dos quadrados dos três valores lidos é: ${somaQuadrado}`);
}