function exercicio46() {
    alert("Fatorial dos valores ímpares de 1 a 10");
    
    let fatorial = 1;

    for (let contador = 1; contador < 11; contador++) {
        if (contador % 2 != 0) {
            for (let contadorFatorial = 1; contadorFatorial < contador+1; contadorFatorial++) {
                fatorial *= contadorFatorial;
            }
            alert(`${contador}! = ${fatorial}`);
            fatorial = 1;
        }
    }
}