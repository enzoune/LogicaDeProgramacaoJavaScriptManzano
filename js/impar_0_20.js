function exercicio21() {
    alert("Valores ímpares de 0 a 20");

    let contador = 0;

    while (contador < 21) {
        if (contador % 2 != 0) {
            alert(contador);
        }
        contador += 1;
    }
}