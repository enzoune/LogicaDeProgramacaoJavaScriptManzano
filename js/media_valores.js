function exercicio34() {
    alert("Média aritmética dos valores inseridos");

    let numero, media;
    let totalValoresLidos = 0;
    let soma = 0;

    do {
        numero = Number(prompt("Digite um valor: "));
        if (numero > -1) {
            soma += numero;
            totalValoresLidos++;
        }
    } while (numero > -1)

    if (soma == 0) {
        alert("ERRO: Não é possível realizar divisão por 0");
    } else {
        media = soma / totalValoresLidos;
        alert(`O total somatório é: ${soma}\nA média aritmética dos valores inseridos é: ${media}\nO total de valores lido é: ${totalValoresLidos}`);
    }
}