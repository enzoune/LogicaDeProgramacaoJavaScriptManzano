function exercicio45() {
    alert("Conversão de Celsius em Fahrenheit de 10 em 10 graus");
    
    let fahrenheit;

    for(let celsius = 10; celsius < 101; celsius++) {
        if(celsius % 10 == 0) {
            fahrenheit = (9*celsius+160)/5;
            alert(`${celsius}°C --- ${fahrenheit}°F`);
        }
    }
}