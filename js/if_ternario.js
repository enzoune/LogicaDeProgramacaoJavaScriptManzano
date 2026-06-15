function exercicio51() {
    let numero = Number(prompt("Digite um número referente ao dia da semana: "));

    let mensagem = (numero == 1) ? ("Domingo") : (numero == 2) ? ("Segunda") : (numero == 3) ? ("Terça") : (numero == 4) ? ("Quarta") : (numero == 5) ? ("Quinta") : (numero == 6) ? ("Sexta") : (numero == 7) ? ("Sabádo") : ("Não há dia correspondente");

    alert(mensagem);

    // ? O que vai fazer
    // : else
}
