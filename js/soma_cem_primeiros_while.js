function exercicio19() {
    alert("Soma total dos cem primeiros números inteiros");

    let contador = 1;
    let soma = 0;

    while (contador < 101) {
        soma += contador;
        contador += 1;
    }

    alert(`A soma total dos primeiros cem números é: ${soma}`);
}