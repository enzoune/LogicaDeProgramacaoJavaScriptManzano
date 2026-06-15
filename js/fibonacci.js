function exercicio24() {
    alert("Série de Fibonacci até 15º termo");

    let contador = 0;
    let valor = 1;
    let anterior = 1;

    while (contador < 15) {
        alert(valor);
        anterior = valor - anterior;
        valor += anterior;
        contador++;
    }
}