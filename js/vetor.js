function exercicio47() {
    alert("Lê 10 elementos e apresenta");

    let numeros = [];

    for(let contador = 0; contador < 10; contador++) {
        numeros[contador] = Number(prompt("Digite um número: "));
    }

    for(let contador = 0; contador < 10; contador++) {
        alert(numeros[contador]);
    }
}