function exercicio40() {
    alert("Soma dos valores pares de 1 até 500");

    let soma = 0;

    for(let contador = 1; contador < 501; contador++) {
        if(contador % 2 == 0) {
            soma += contador;
        }
    }

    alert(`A soma dos valores pares é: ${soma}`)
}