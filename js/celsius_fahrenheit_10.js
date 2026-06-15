function exercicio25() {
    alert("Conversão Celsius Fahrenheit de 10 em 10 graus");

    let contador = 10; 
    let conversaoFahrenheit;

    while (contador < 101) {
        if (contador % 10 == 0) {
            conversaoFahrenheit = (9*contador+160)/5;
            alert(`${contador}°C = ${conversaoFahrenheit}°F`);
        }
        contador++;
    }
}