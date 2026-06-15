function exercicio54() {
    alert("Calcula a quantidade de litros na viagem");

    let tempoGasto = Number(prompt("Digite o tempo gasto na viagem (em horas): "));
    let velocidadeMedia = Number(prompt("Digite a velocidade média (em Km/h): "));
    
    let distancia = tempoGasto*velocidadeMedia;
    let litrosUsados = distancia/12;

    alert(`Velocidade média: ${velocidadeMedia} Km/h\nTempo gasto na viagem: ${tempoGasto} h\nDistância percorrida: ${distancia} Km\nLitros usados na viagem: ${litrosUsados.toFixed(2)} L`);
}