function exercicio28() {
    alert("Área total de uma residência");

    let continuarLoop = true, nome, largura, comprimento, areaComodo, areaTotalResidencia = 0;
    let opcaoContinuar;

    while (continuarLoop) {
        nome = prompt("Digite o nome do cômodo: ");
        largura = Number(prompt("Digite o valor da largura do cômodo: "));
        comprimento = Number(prompt("Digite o valor do comprimento do cômodo: "));

        areaComodo = largura * comprimento;
        areaTotalResidencia += areaComodo;

        alert(`Nome do cômodo: ${nome}\nÁrea do cômodo: ${areaComodo} m²`);

        do {
            opcaoContinuar = prompt("Deseja continuar calculando novos cômodos? ('S' ou 'N'): ");

            if (opcaoContinuar == "N") {
                continuarLoop = false;
                opcaoContinuar = false;
            } else if (opcaoContinuar == "S") {
                opcaoContinuar = false;
            } else {
                alert("ERRO: Resposta não identificada");
                opcaoContinuar = true;
            }
        } while (opcaoContinuar)
    }

    alert(`A área total da residência é de: ${areaTotalResidencia} m²`);
}