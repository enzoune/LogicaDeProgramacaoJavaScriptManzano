function exercicio23() {
    alert("Resultado da potência");

    let base = Number(prompt("Digite o valor da base: "));
    let expoente = Number(prompt("Digite o valor do expoente: "));
    let contador = 0, resultado = 1;

    while (contador < expoente) {
        resultado *= base;
        contador++;
    }

    alert(`O resultado de ${base} ^ ${expoente} é: ${resultado}`);
}