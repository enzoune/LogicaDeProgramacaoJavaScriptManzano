function exercicio31() {
    alert("Quantidade de grãos em um tabuleiro de xadrez");

    let contador = 1;
    let soma = 1;
    let graosDobrados = 1;

    do {
        graosDobrados *= 2;
        soma += graosDobrados;
        contador++;
    } while(contador < 65)
    
    alert(`A somatória do número de grãos em um tabuleiro de xadrez é ${soma}`);
}
