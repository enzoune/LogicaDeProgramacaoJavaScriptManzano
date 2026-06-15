function exercicio27() {
    alert("Soma e média dos valores pares de 50 a 70");

    let contador = 50;
    let soma = 0; 
    let divisor = 0;

    while (contador < 71) {
        if (contador % 2 == 0) {
            soma += contador;
            divisor++;
        }
        contador++;
    }
    
    let media = soma/divisor;

    alert(`A soma dos valores pares de 50 a 70 é: ${soma}\nA média dos valores pares de 50 a 70 é: ${media}`);
}