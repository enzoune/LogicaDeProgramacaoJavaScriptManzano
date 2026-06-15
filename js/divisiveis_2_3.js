function exercicio13() {
    alert("Divisíveis por 2 e 3");

    let numeros = []

    for (let contador = 0; contador < 4; contador++) {
        numeros[contador] = Number(prompt("Digite um valor"));
    }

    for(let contador = 0; contador < 4; contador++) {
        if (numeros[contador] % 2 == 0) {
            alert(numeros[contador]);
        }
        if (numeros[contador] % 3 == 0) {
            alert(numeros[contador]);
        }
    }
}