function exercicio49() {
    alert("Quadrado dos números inteiros de 15 a 200");

    let contador = 15;
    let resultado;

    do {
        resultado = contador**2;
        alert(`${contador}² = ${resultado}`);
        contador++;
    } while(contador < 201)
}