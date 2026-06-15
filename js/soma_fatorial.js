function exercicio33() {
    alert("Somatória do fatorial de 15 valores");

    let contador = 0;
    let fatorial = 1;
    let valores = [];
    let contadorFatorial = 1;
    let soma = 0;

    do {
        valores[contador] = Number(prompt("Digite um valor: "));
        contador++;
    } while (contador < 15)

    contador = 0;

    do {
        do {
            fatorial *= contadorFatorial;
            contadorFatorial++;
        } while (contadorFatorial <= valores[contador])
        soma += fatorial;
        contadorFatorial = 1;
        fatorial = 1;
        contador++;
    } while (contador < 15)

    alert(`A soma do fatorial dos valores é: ${soma}`);
}