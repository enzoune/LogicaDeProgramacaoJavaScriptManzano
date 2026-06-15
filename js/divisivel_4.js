function exercicio30() {
    alert("Valores divisíveis por 4 menores que 200");

    let contador = 1;

    do {
        if(contador % 4 == 0) {
            alert(contador);
        }
        contador++;
    } while(contador < 200)
}