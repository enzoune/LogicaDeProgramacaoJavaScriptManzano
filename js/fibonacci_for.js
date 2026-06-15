function exercicio44() {
    alert("Fibonacci");

    let anterior = 0;
    let atual = 1;

    for(let contador = 0; contador < 15; contador++) {
        alert(atual);
        atual += anterior;
        anterior = atual-anterior;
    }
}