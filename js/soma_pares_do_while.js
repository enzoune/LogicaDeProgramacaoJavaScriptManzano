function exercicio55() {
    alert("Soma os valores pares de 1 a 500");

    let contador = 1;
    let soma = 0;

    do {
        if(contador % 2 == 0) 
            soma += contador;
        contador++
    } while(contador < 501)
    
    alert(`A soma dos valores é: ${soma}`);
}