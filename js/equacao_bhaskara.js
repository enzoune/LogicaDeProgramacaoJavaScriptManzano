function exercicio12() {
    alert("Equação Bhaskara");

    let variavelA = Number(prompt("Digite um valor para 'a': "));
    let variavelB = Number(prompt("Digite um valor para 'b': "));
    let variavelC = Number(prompt("Digite um valor para 'c': "));

    if (variavelA != 0) {
        let delta = (variavelB ** 2) - 4 * variavelA * variavelC;
        let raizQuadradaDelta = Math.sqrt(delta);
        let resultado1 = (-variavelB + raizQuadradaDelta) / (2 * variavelA);
        let resultado2 = (-variavelB - raizQuadradaDelta) / (2 * variavelA);

        alert(`O resultado x' : ${resultado1}\nO resultado x" : ${resultado2}`);
    } else {
        alert("ERRO: Variável 'a' deve ser diferente de zero");
    }
}