function exercicio37() {
    alert("Divisão inteira utilizando loop");

    let dividendo = Number(prompt("Digite um número para o dividendo: "));
    let divisor = Number(prompt("Digite um número para o divisor: "));
    let resultadoDivisao = 0;
    
    let sinal = true;
    
    if (dividendo < 0 && divisor < 0) {
        dividendo *= -1;
        divisor *= -1;
    } else if (dividendo < 0) {
        dividendo *= -1;
        sinal = false;
    } else if (divisor < 0) {
        divisor *= -1;
        sinal = false;
    }
    
    let auxiliar = dividendo;
    
    do {
        auxiliar -= divisor;
        if (auxiliar < 0) {
            break;
        }
        resultadoDivisao++;
    } while (auxiliar > 0)

    if (sinal == true) {
        alert(resultadoDivisao);
    } else {
        resultadoDivisao *= -1;
        alert(resultadoDivisao);
    }
}