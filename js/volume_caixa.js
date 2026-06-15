function exercicio04() {
    alert("Calcula o volume da caixa retangular");

    let comprimento = Number(prompt("Digite o valor do comprimento: "));
    let largura = Number(prompt("Digite o valor da largura: "));
    let altura = Number(prompt("Digite o valor da altura: "));

    let volume = comprimento*largura*altura;

    alert(`O volume da caixa retangular é: ${volume} cm³`);
}