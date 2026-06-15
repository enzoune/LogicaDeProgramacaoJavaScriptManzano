function exercicio11() {
    alert("Módulo do valor lido");

    let numero = Number(prompt("Digite um valor: "));

    if (numero < 0) {
        numero *= -1;
    }

    alert(`O módulo do valor inserido é: ${numero}`);
}