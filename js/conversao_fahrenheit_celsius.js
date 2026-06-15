function exercicio01() {
    alert("Conversão de Fahrenheit para Celsius");

    let fahrenheit = Number(prompt("Digite a temperatura em Fahrenheit: "));
    let celsius = (fahrenheit-32)*(5/9);

    alert(`A conversão de ${fahrenheit} °F para celsius é: ${celsius} °C`);
}