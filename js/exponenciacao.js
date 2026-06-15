function exercicio22() {
    alert("Resultado das potências de 3");

    let contador = 0;
    let potencia = 1;
    
    while (contador < 16) {
        alert(`3 ^ ${contador} = ${potencia}`);
        potencia *= 3;
        contador ++;
    }
}