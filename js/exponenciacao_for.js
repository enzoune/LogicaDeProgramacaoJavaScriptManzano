function exercicio42() {
    alert("Resultado das potências de 3");

    let potencia = 1;
    
    for(let contador = 0; contador < 16; contador++) {
        alert(`3 ^ ${contador} = ${potencia}`);
        potencia *= 3;
    }
}