function exercicio03() {
    alert("Distributiva");

    let valorA = Number(prompt("Digite um valor para A: "));
    let valorB = Number(prompt("Digite um valor para B: "));
    let valorC = Number(prompt("Digite um valor para C: "));
    let valorD = Number(prompt("Digite um valor para D: "));

    let somaAB = valorA + valorB;
    let somaAC = valorA + valorC;
    let somaAD = valorA + valorD;
    let somaBC = valorB + valorC;
    let somaBD = valorB + valorD;
    let somaCD = valorC + valorD;

    let multiplicacaoAB = valorA * valorB;
    let multiplicacaoAC = valorA * valorC;
    let multiplicacaoAD = valorA * valorD;
    let multiplicacaoBC = valorB * valorC;
    let multiplicacaoBD = valorB * valorD;
    let multiplicacaoCD = valorC * valorD;

    alert(`--- SOMA ---\n\nA (${valorA}) + B (${valorB}) = ${somaAB}\nA (${valorA}) + C (${valorC}) = ${somaAC}\nA (${valorA}) + D (${valorD}) = ${somaAD}\nB (${valorB}) + C (${valorC}) = ${somaBC}\nB (${valorB}) + D (${valorD}) = ${somaBD}\nC (${valorC}) + D (${valorD}) = ${somaCD}`);
    alert(`--- Multiplicação ---\n\nA (${valorA}) * B (${valorB}) = ${multiplicacaoAB}\nA (${valorA}) * C (${valorC}) = ${multiplicacaoAC}\nA (${valorA}) * D (${valorD}) = ${multiplicacaoAD}\nB (${valorB}) * C (${valorC}) = ${multiplicacaoBC}\nB (${valorB}) * D (${valorD}) = ${multiplicacaoBD}\nC (${valorC}) * D (${valorD}) = ${multiplicacaoCD}`);
}