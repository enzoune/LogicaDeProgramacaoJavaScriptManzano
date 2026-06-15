function exercicio10() {
    alert("A diferença do maior pelo menor");

    let numero1 = Number(prompt("Digite um valor: "));
    let numero2 = Number(prompt("Digite outro valor: "));

    let subtracao;

    if (numero1 > numero2) {
        subtracao = numero1-numero2;
    } else {
        subtracao = numero2-numero1;
    }

    alert(`A diferença do maior pelo menor valor é: ${subtracao}`)
}