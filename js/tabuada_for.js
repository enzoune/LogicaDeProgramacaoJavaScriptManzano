function exercicio39() {
    alert("Tabuada de 1 ao 10");

    let numero = Number(prompt("Digite um número: "));
    let multiplicacao;

    for(let contador = 1; contador < 11; contador++) {
        multiplicacao = numero * contador;
        alert(`${numero} x ${contador} = ${multiplicacao}`);
    }
}