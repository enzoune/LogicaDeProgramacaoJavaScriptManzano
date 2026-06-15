function exercicio50() {
    alert("Calcula a prestação em atraso");

    let valorBoleto = Number(prompt("Digite o valor do boleto: "));
    let taxa = Number(prompt("Digite a taxa cobrada (%): "));
    let tempoAtraso = Number(prompt("Digite o tempo de atraso (dias): "));

    let prestacao = valorBoleto+(valorBoleto*taxa/100)*tempoAtraso;

    alert("O valor da prestação em atraso é: R$ " + prestacao.toFixed(2));
}