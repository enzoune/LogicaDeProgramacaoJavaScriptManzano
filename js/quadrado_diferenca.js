function exercicio05() {
    alert("Calcula o quadrado da diferença");

    let numero1 = Number(prompt("Digite um valor: "));
    let numero2 = Number(prompt("Digite outro valor: "));

    let resultado = (numero1-numero2)**2;

    alert(`O resultado do quadrado da diferença do primeiro pelo segundo: ${resultado}`);
}