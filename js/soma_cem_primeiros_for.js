function exercicio38() {
    alert("Soma dos cem primeiros números inteiros");

    let soma = 0;

    for(let contador = 0; contador < 101; contador++) {
        soma += contador;
    }

    alert(`A soma dos cem primeiros números inteiros é: ${soma}`);
}