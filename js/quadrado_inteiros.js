function exercicio48() {
    alert("Quadrados dos números inteiros de 15 a 200");
    
    let quadrado;

    for(let contador = 15; contador < 201; contador++) {
        quadrado = contador**2;
        alert(`${contador} ^ 2 = ${quadrado}`);
    }
}