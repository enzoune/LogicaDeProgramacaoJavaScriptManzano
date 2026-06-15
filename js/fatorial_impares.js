function exercicio35() {
    alert("Fatorial dos valores ímpares de 1 a 10");

    let contador = 1;
    let fatorial = 1;
    let contadorFatorial = 1;
    
    do {
        if (contador % 2 != 0) {
            do {
                fatorial *= contadorFatorial;
                contadorFatorial++;
            } while (contadorFatorial <= contador)
            
            alert(`${contador}! = ${fatorial}`);
            fatorial = 1;
            contadorFatorial = 1;
        }
        contador++;
    } while (contador < 11)
}