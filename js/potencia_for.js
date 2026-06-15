function exercicio43() {
    alert("Resultado da potência");

    let base = Number(prompt("Digite o valor da base: "));
    let expoente = Number(prompt("Digite o valor do expoente: "));
    let potencia = 1;

    for(let contador = 0; contador < expoente; contador++) {
        potencia *= base;
    }

    alert(`O resultado de ${base} ^ ${expoente} é: ${potencia}`);
}