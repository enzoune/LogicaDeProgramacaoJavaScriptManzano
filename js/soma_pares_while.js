function exercicio20() {
    alert("Soma dos valores pares de 1 a 500");

    let contador = 1;
    let soma = 0;

    while (contador < 501) {
        if (contador % 2 == 0) {
            soma += contador;
        }
        contador += 1;
    }

    alert(`A soma total dos valores pares de 1 a 500 é: ${soma}`);
}