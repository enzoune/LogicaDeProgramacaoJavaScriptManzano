function exercicio18() {
    alert("Tabuada de 1 ao 10");

    let numero = Number(prompt("Digite um número: "));
    let contador = 1;
    let produto;

    while (contador < 11) {
        produto = numero*contador;
        alert(`${numero} x ${contador} = ${produto}`);
        contador += 1;
    }
}