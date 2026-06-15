function exercicio07() {
    alert("Conversão de em dólar de um valor lido em real");

    let cotacaoDolar = Number(prompt("Digite o valor da cotação do dólar: "));
    let quantidadeReal = Number(prompt("Digite a quantidade de reais disponível: "));

    let conversaoDolar = quantidadeReal/cotacaoDolar;

    alert(`A conversão de real para dólar é: $ ${conversaoDolar.toFixed(2)}`);
}