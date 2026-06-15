function exercicio53() {
    alert("Calcula valores");

    let numero1 = Number(prompt("Digite um número: "));
    let numero2 = Number(prompt("Digite outro número: "));

    let resposta = (numero1*numero2)+5;

    if (resposta <= 0) {
        alert(`O valor obtido foi: ${resposta}\nResultado: 'A'`);
    } else if (resposta <= 100) {
        alert(`O valor obtido foi: ${resposta}\nResultado: 'B'`);
    } else {
        alert(`O valor obtido foi: ${resposta}\nResultado: 'C'`);
    }
}