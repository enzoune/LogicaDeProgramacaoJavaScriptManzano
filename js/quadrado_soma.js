function exercicio09() {
    alert("Quadrado da soma dos valores lidos");

    let numero1 = Number(prompt("Digite o valor de A: "));
    let numero2 = Number(prompt("Digite o valor de B: "));
    let numero3 = Number(prompt("Digite o valor de C: "));

    let quadradoSoma = (numero1+numero2+numero3)**2;

    alert(`O quadrado da soma dos três valores lidos é: ${quadradoSoma}`);
}