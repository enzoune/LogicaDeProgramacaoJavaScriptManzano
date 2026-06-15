function exercicio06() {
    alert("Conversão de em real de um valor lido em dólar");

    let cotacaoDolar = Number(prompt("Digite o valor da cotação do dólar: "));
    let quantidadeDolar = Number(prompt("Digite a quantidade de dólar disponível: "));

    let conversaoReal = cotacaoDolar*quantidadeDolar;

    alert(`A conversão de dólar para real é: R$ ${conversaoReal.toFixed(2)}`);
}