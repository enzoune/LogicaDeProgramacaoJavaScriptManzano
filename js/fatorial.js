function exercicio32() {
    alert("Fatorial");

    let numeroLido = Number(prompt("Digite um número: "));
    let numero = numeroLido;
    let fatorial = 1;

    for (let contador = 0; contador < numeroLido; contador++) {
        fatorial *= numero;
        numero--;
    }

    alert(`${numeroLido}! é igual a: ${fatorial}`);
}