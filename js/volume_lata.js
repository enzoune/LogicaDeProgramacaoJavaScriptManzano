function exercicio02() {
    alert("Volume de uma lata de óleo");

    const pi = 3.14;

    let raio = Number(prompt("Digite o valor do raio: "));
    let altura = Number(prompt("Digite o valor da altura: "));

    let volume = pi*raio**2*altura;

    alert(`O volume da late de óleo é: ${volume.toFixed(2)} m³`);
}